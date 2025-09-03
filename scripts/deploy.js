const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const PatientRecords = await hre.ethers.getContractFactory("PatientRecords");
  const patientRecords = await PatientRecords.deploy();
  await patientRecords.deployed();

  console.log("✅ PatientRecords deployed to:", patientRecords.address);

  // save to frontend/src/abi/
  const frontendDir = path.join(__dirname, "..", "frontend", "src", "abi");
  if (!fs.existsSync(frontendDir)) fs.mkdirSync(frontendDir, { recursive: true });

  fs.writeFileSync(path.join(frontendDir, "contract-address.json"), JSON.stringify({ address: patientRecords.address }, null, 2));

  const artifact = await hre.artifacts.readArtifact("PatientRecords");
  fs.writeFileSync(path.join(frontendDir, "PatientRecords.json"), JSON.stringify(artifact, null, 2));

  console.log("✅ ABI + Address copied to frontend/src/abi/");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
