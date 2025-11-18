// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract EthicalSupply is Ownable, ReentrancyGuard {
    enum Role { None, Supplier, Manufacturer, Auditor }
    enum ShipmentStatus { Created, AuditedPass, AuditedFail }

    struct Participant {
        Role role;
        string name;
        uint256 stake;
        bool active;
    }

    struct Shipment {
        uint256 id;
        address supplier;
        address manufacturer;
        string material;
        uint256 quantity;
        string cid; // IPFS CID or hash
        uint256 timestamp;
        ShipmentStatus status;
    }

    uint256 public nextShipmentId;
    mapping(address => Participant) public participants;
    mapping(uint256 => Shipment) public shipments;
    mapping(address => uint256[]) public supplierShipments;
    mapping(address => uint256[]) public manufacturerShipments;

    event ParticipantRegistered(address indexed who, Role role, string name);
    event StakeAdded(address indexed supplier, uint256 amount, uint256 newStake);
    event ShipmentCreated(uint256 indexed id, address indexed supplier, address indexed manufacturer, string material, string cid);
    event AuditPerformed(uint256 indexed id, address indexed auditor, bool passed, uint256 penalty);

    modifier onlyRole(Role r) {
        require(participants[msg.sender].role == r && participants[msg.sender].active, "invalid role");
        _;
    }

    // register participants (owner can also pre-register)
    function registerParticipant(address who, Role r, string calldata name) external onlyOwner {
        require(r != Role.None, "invalid role");
        participants[who] = Participant({ role: r, name: name, stake: 0, active: true });
        emit ParticipantRegistered(who, r, name);
    }

    // supplier stakes funds
    function addStake() external payable {
        require(participants[msg.sender].role == Role.Supplier, "not supplier");
        require(msg.value > 0, "must send ether");
        participants[msg.sender].stake += msg.value;
        emit StakeAdded(msg.sender, msg.value, participants[msg.sender].stake);
    }

    function createShipment(
        address manufacturer,
        string calldata material,
        uint256 quantity,
        string calldata cid
    ) external onlyRole(Role.Supplier) {
        require(participants[manufacturer].role == Role.Manufacturer && participants[manufacturer].active, "invalid manufacturer");
        require(quantity > 0, "quantity must be positive");
        require(bytes(cid).length > 0, "cid required");

        uint256 id = nextShipmentId++;
        shipments[id] = Shipment({
            id: id,
            supplier: msg.sender,
            manufacturer: manufacturer,
            material: material,
            quantity: quantity,
            cid: cid,
            timestamp: block.timestamp,
            status: ShipmentStatus.Created
        });

        supplierShipments[msg.sender].push(id);
        manufacturerShipments[manufacturer].push(id);

        emit ShipmentCreated(id, msg.sender, manufacturer, material, cid);
    }

    // auditor posts result; on fail apply penalty
    function performAudit(
        uint256 shipmentId,
        bool passed,
        uint256 penaltyAmount
    ) external nonReentrant onlyRole(Role.Auditor) {
        Shipment storage s = shipments[shipmentId];
        require(s.timestamp != 0, "unknown shipment");
        require(s.status == ShipmentStatus.Created, "already audited");

        uint256 penalty = 0;
        if (!passed) {
            // cap penalty to supplier stake
            uint256 stake = participants[s.supplier].stake;
            penalty = penaltyAmount <= stake ? penaltyAmount : stake;
            if (penalty > 0) {
                participants[s.supplier].stake -= penalty;
                // send penalty to manufacturer
                (bool sent, ) = s.manufacturer.call{ value: penalty }("");
                require(sent, "transfer failed");
            }
            s.status = ShipmentStatus.AuditedFail;
        } else {
            s.status = ShipmentStatus.AuditedPass;
        }

        emit AuditPerformed(shipmentId, msg.sender, passed, penalty);
    }

    // view helper
    function getShipment(uint256 id) external view returns (Shipment memory) {
        return shipments[id];
    }

    function getSupplierShipments(address supplier) external view returns (uint256[] memory) {
        return supplierShipments[supplier];
    }

    function getManufacturerShipments(address manufacturer) external view returns (uint256[] memory) {
        return manufacturerShipments[manufacturer];
    }

    function getParticipant(address who) external view returns (Participant memory) {
        return participants[who];
    }

    // owner can withdraw small leftover funds if needed (emergency only)
    function emergencyWithdraw(address to, uint256 amount) external onlyOwner {
        require(to != address(0), "invalid address");
        (bool ok, ) = to.call{ value: amount }("");
        require(ok, "withdraw failed");
    }
}

