import { expect } from "chai";
import { ethers } from "hardhat";
import { EthicalSupply } from "../typechain-types";
import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";

describe("EthicalSupply", function () {
  let ethicalSupply: EthicalSupply;
  let owner: HardhatEthersSigner;
  let supplier: HardhatEthersSigner;
  let manufacturer: HardhatEthersSigner;
  let auditor: HardhatEthersSigner;

  beforeEach(async function () {
    [owner, supplier, manufacturer, auditor] = await ethers.getSigners();

    const EthicalSupplyFactory = await ethers.getContractFactory("EthicalSupply");
    ethicalSupply = await EthicalSupplyFactory.deploy();
    await ethicalSupply.waitForDeployment();

    // Register participants
    await ethicalSupply
      .connect(owner)
      .registerParticipant(supplier.address, 1, "Supplier Co"); // Role.Supplier = 1
    await ethicalSupply
      .connect(owner)
      .registerParticipant(manufacturer.address, 2, "Manufacturer Co"); // Role.Manufacturer = 2
    await ethicalSupply
      .connect(owner)
      .registerParticipant(auditor.address, 3, "Auditor Co"); // Role.Auditor = 3
  });

  describe("Registration", function () {
    it("Should register participants correctly", async function () {
      const participant = await ethicalSupply.getParticipant(supplier.address);
      expect(participant.role).to.equal(1); // Role.Supplier
      expect(participant.name).to.equal("Supplier Co");
      expect(participant.active).to.be.true;
    });

    it("Should not allow non-owner to register", async function () {
      await expect(
        ethicalSupply.connect(supplier).registerParticipant(supplier.address, 1, "Test")
      ).to.be.revertedWithCustomError(ethicalSupply, "OwnableUnauthorizedAccount");
    });
  });

  describe("Staking", function () {
    it("Should allow supplier to add stake", async function () {
      const stakeAmount = ethers.parseEther("1.0");
      await expect(ethicalSupply.connect(supplier).addStake({ value: stakeAmount }))
        .to.emit(ethicalSupply, "StakeAdded")
        .withArgs(supplier.address, stakeAmount, stakeAmount);

      const participant = await ethicalSupply.getParticipant(supplier.address);
      expect(participant.stake).to.equal(stakeAmount);
    });

    it("Should not allow non-supplier to stake", async function () {
      await expect(
        ethicalSupply.connect(manufacturer).addStake({ value: ethers.parseEther("1.0") })
      ).to.be.revertedWith("not supplier");
    });
  });

  describe("Shipment Creation", function () {
    beforeEach(async function () {
      await ethicalSupply.connect(supplier).addStake({ value: ethers.parseEther("10.0") });
    });

    it("Should create shipment", async function () {
      await expect(
        ethicalSupply
          .connect(supplier)
          .createShipment(manufacturer.address, "Cotton", 1000, "QmTestCID123")
      )
        .to.emit(ethicalSupply, "ShipmentCreated")
        .withArgs(0, supplier.address, manufacturer.address, "Cotton", "QmTestCID123");

      const shipment = await ethicalSupply.getShipment(0);
      expect(shipment.supplier).to.equal(supplier.address);
      expect(shipment.manufacturer).to.equal(manufacturer.address);
      expect(shipment.material).to.equal("Cotton");
      expect(shipment.quantity).to.equal(1000);
      expect(shipment.cid).to.equal("QmTestCID123");
      expect(shipment.status).to.equal(0); // ShipmentStatus.Created
    });

    it("Should not allow non-supplier to create shipment", async function () {
      await expect(
        ethicalSupply
          .connect(manufacturer)
          .createShipment(manufacturer.address, "Cotton", 1000, "QmTestCID123")
      ).to.be.revertedWith("invalid role");
    });
  });

  describe("Auditing", function () {
    beforeEach(async function () {
      await ethicalSupply.connect(supplier).addStake({ value: ethers.parseEther("10.0") });
      await ethicalSupply
        .connect(supplier)
        .createShipment(manufacturer.address, "Cotton", 1000, "QmTestCID123");
    });

    it("Should allow auditor to pass audit", async function () {
      await expect(ethicalSupply.connect(auditor).performAudit(0, true, 0))
        .to.emit(ethicalSupply, "AuditPerformed")
        .withArgs(0, auditor.address, true, 0);

      const shipment = await ethicalSupply.getShipment(0);
      expect(shipment.status).to.equal(1); // ShipmentStatus.AuditedPass
    });

    it("Should apply penalty on failed audit", async function () {
      const penaltyAmount = ethers.parseEther("5.0");
      const manufacturerBalanceBefore = await ethers.provider.getBalance(manufacturer.address);

      await expect(ethicalSupply.connect(auditor).performAudit(0, false, penaltyAmount))
        .to.emit(ethicalSupply, "AuditPerformed")
        .withArgs(0, auditor.address, false, penaltyAmount);

      const shipment = await ethicalSupply.getShipment(0);
      expect(shipment.status).to.equal(2); // ShipmentStatus.AuditedFail

      const participant = await ethicalSupply.getParticipant(supplier.address);
      expect(participant.stake).to.equal(ethers.parseEther("5.0")); // 10 - 5

      const manufacturerBalanceAfter = await ethers.provider.getBalance(manufacturer.address);
      expect(manufacturerBalanceAfter - manufacturerBalanceBefore).to.equal(penaltyAmount);
    });

    it("Should cap penalty to supplier stake", async function () {
      const penaltyAmount = ethers.parseEther("20.0"); // More than stake
      const actualPenalty = ethers.parseEther("10.0"); // Capped to stake

      await ethicalSupply.connect(auditor).performAudit(0, false, penaltyAmount);

      const participant = await ethicalSupply.getParticipant(supplier.address);
      expect(participant.stake).to.equal(0);
    });

    it("Should not allow non-auditor to audit", async function () {
      await expect(
        ethicalSupply.connect(supplier).performAudit(0, true, 0)
      ).to.be.revertedWith("invalid role");
    });
  });
});

