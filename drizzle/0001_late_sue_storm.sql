CREATE TABLE `agency_metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`metric_name` varchar(255) NOT NULL,
	`value` decimal(15,2) NOT NULL,
	`period` varchar(50),
	`source` varchar(100),
	`recorded_at` timestamp NOT NULL DEFAULT (now()),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agency_metrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `blog_posts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`excerpt` text,
	`author_id` int NOT NULL,
	`category` varchar(100),
	`tags` json,
	`published` boolean NOT NULL DEFAULT false,
	`views` int NOT NULL DEFAULT 0,
	`engagement_score` decimal(10,2) DEFAULT '0',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `blog_posts_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_posts_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `notification_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` varchar(100) NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text,
	`recipient_id` int,
	`related_entity_type` varchar(100),
	`related_entity_id` int,
	`sent` boolean NOT NULL DEFAULT false,
	`sent_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notification_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `streamer_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`platform` varchar(100) NOT NULL,
	`platform_handle` varchar(255) NOT NULL,
	`followers` int,
	`experience` text,
	`motivation` text,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`notes` text,
	`reviewed_by` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `streamer_applications_id` PRIMARY KEY(`id`)
);
