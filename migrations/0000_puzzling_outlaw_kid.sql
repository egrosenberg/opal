CREATE TABLE `tracks` (
	`_idx` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`_table` text DEFAULT 'tracks' NOT NULL,
	`path` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `tracks_path_unique` ON `tracks` (`path`);