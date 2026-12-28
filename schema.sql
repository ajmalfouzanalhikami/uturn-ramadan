CREATE TABLE IF NOT EXISTS participants(
 id TEXT PRIMARY KEY,name TEXT NOT NULL,phone TEXT,category TEXT NOT NULL DEFAULT 'men',
 parent_name TEXT,team_code TEXT,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS checkins(
 participant_id TEXT NOT NULL,date TEXT NOT NULL,tasks TEXT NOT NULL DEFAULT '[]',
 quran_pages INTEGER NOT NULL DEFAULT 0,dhikr_count INTEGER NOT NULL DEFAULT 0,
 excused INTEGER NOT NULL DEFAULT 0,points INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL,
 PRIMARY KEY(participant_id,date));
CREATE TABLE IF NOT EXISTS teams(code TEXT PRIMARY KEY,name TEXT NOT NULL,created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_checkins_date ON checkins(date);
CREATE INDEX IF NOT EXISTS idx_participants_category ON participants(category);
CREATE INDEX IF NOT EXISTS idx_participants_team ON participants(team_code);
