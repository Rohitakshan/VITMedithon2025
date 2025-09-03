// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract PatientRecords {
    struct Record {
        string description;
        uint age;
        string date;
        string time;
    }

    // patientID => array of records
    mapping(string => Record[]) private patientRecords;

    // track patient ownership (address -> patientID)
    mapping(address => string) public patientIds;

    // allow doctors (or admins) to add records
    mapping(address => bool) public isDoctor;

    // events
    event RecordAdded(string patientId, string description, uint age, string date, string time, address addedBy);
    event DoctorRegistered(address doctor);

    // register a new patient with ID
    function registerPatient(string memory patientId) public {
        require(bytes(patientIds[msg.sender]).length == 0, "Already registered");
        patientIds[msg.sender] = patientId;
    }

    // allow admin/patient to add a doctor
    function registerDoctor(address doctorAddr) public {
        // NOTE: for simplicity, anyone can add a doctor. 
        // In real-world, restrict to onlyOwner (use OpenZeppelin Ownable).
        isDoctor[doctorAddr] = true;
        emit DoctorRegistered(doctorAddr);
    }

    // patient can add their own record
    function addMyRecord(string memory description, uint age, string memory date, string memory time) public {
        string memory patientId = patientIds[msg.sender];
        require(bytes(patientId).length > 0, "Not registered");
        patientRecords[patientId].push(Record(description, age, date, time));
        emit RecordAdded(patientId, description, age, date, time, msg.sender);
    }

    // doctor can add record to a patient
    function addRecordForPatient(
        string memory patientId,
        string memory description,
        uint age,
        string memory date,
        string memory time
    ) public {
        require(isDoctor[msg.sender], "Not authorized doctor");
        require(bytes(patientId).length > 0, "Invalid patient ID");
        patientRecords[patientId].push(Record(description, age, date, time));
        emit RecordAdded(patientId, description, age, date, time, msg.sender);
    }

    // anyone (patient, doctor) can view patient records
    function getRecords(string memory patientId) public view returns (Record[] memory) {
        return patientRecords[patientId];
    }
}
