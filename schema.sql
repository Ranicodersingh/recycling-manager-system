CREATE DATABASE recycling_manager;
USE recycling_manager;

CREATE TABLE candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    years_experience INT,
    skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE evaluations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    crisis_management INT,
    sustainability INT,
    team_motivation INT,
    total_score INT,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id)
);

CREATE TABLE rankings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    rank_position INT,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id)
);

CREATE INDEX idx_total_score ON evaluations(total_score);
