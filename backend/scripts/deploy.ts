import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  const EthicalSupply = await ethers.getContractFactory("EthicalSupply");
  const ethicalSupply = await EthicalSupply.deploy();

  await ethicalSupply.waitForDeployment();

  const address = await ethicalSupply.getAddress();
  console.log("EthicalSupply deployed to:", address);
  console.log("Contract owner:", await ethicalSupply.owner());

  // Save deployment info (for frontend)
  console.log("\nDeployment Info:");
  console.log(`Address: ${address}`);
  console.log(`Network: ${(await ethers.provider.getNetwork()).chainId}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

