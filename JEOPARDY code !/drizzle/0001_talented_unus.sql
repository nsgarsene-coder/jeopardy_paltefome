CREATE TABLE `events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dayNumber` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`status` enum('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
	`currentRound` enum('round1','round2','final') DEFAULT 'round1',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `gameState` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` int NOT NULL,
	`currentQuestionId` int,
	`isQuestionRevealed` boolean NOT NULL DEFAULT false,
	`isAnswerRevealed` boolean NOT NULL DEFAULT false,
	`timerActive` boolean NOT NULL DEFAULT false,
	`timerRemaining` int NOT NULL DEFAULT 10,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `gameState_id` PRIMARY KEY(`id`),
	CONSTRAINT `gameState_eventId_unique` UNIQUE(`eventId`)
);
--> statement-breakpoint
CREATE TABLE `players` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`score` int NOT NULL DEFAULT 0,
	`position` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `players_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `questions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` int NOT NULL,
	`round` enum('round1','round2','final') NOT NULL,
	`category` varchar(255) NOT NULL,
	`value` int NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`isDailyDouble` boolean NOT NULL DEFAULT false,
	`isAnswered` boolean NOT NULL DEFAULT false,
	`answeredBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `questions_id` PRIMARY KEY(`id`)
);
