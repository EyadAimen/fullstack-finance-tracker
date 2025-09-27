CREATE DATABASE FinanceTrack;

-- user table
CREATE TABLE User (
    id INT(10) AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQE NOT NULL,
    isVerified BOOLEAN NOT NULL,
    verificationToken INT(6) NOT NULL,
    password VARCHAR(255) NOT NULL,
    goal INT(6) NOT NULL,
    currency VARCHAR(20) NOT NULL,
    refreshToken VARCHAR(255)
);

-- Transaction Table, it has the userid as a foreign key with the user
CREATE TABLE Transaction (
    id INT(10) AUTO_INCREMENT PRIMARY KEY,
    cost INT(6) NOT NULL,
    transactionDate DATE NOT NULL,
    type VARCHAR(20) NOT NULL,
    userID INT(10) NOT NULL,
    note VARCHAR(255),
    income BOOLEAN NOT NULL,
    CONSTRAINT fk_userID FOREIGN KEY (userID) REFERENCES User(id)
);

-- FutureTransaction table, it has transactions that the user has to do in the near future
CREATE TABLE FutureTransaction (
    id INT(10) AUTO_INCREMENT PRIMARY KEY,
    cost INT(6) NOT NULL,
    transactionDate DATE NOT NULL,
    type VARCHAR(20) NOT NULL,
    userID INT(10) NOT NULL,
    note VARCHAR(255),
    CONSTRAINT fk_fuserID FOREIGN KEY (userID) REFERENCES User(id)
);

-- AI spanding recommendation table
CREATE TABLE AI (
    id INT(10) AUTO_INCREMENT PRIMARY KEY,
    userID INT(10) NOT NULL,
    recommendationDate DATE NOT NULL,
    recommendation TEXT NOT NULL,
    CONSTRAINT fk_AIuserID FOREIGN KEY (userID) REFERENCES User(id)
);