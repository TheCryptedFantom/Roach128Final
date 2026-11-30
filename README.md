# Ninjago: The World of the Ninja

## Project Description

**Ninjago: The World of the Ninja** is a website dedicated to exploring the world of Ninjago. Users can learn about the ninja, their elemental powers, and the stories of the Ninjago universe.

The website includes a character database where users can add, view, edit, and delete characters along with their elemental powers.

## Live Website

[Visit Ninjago: The World of the Ninja](https://roach128webfinal.netlify.app/)

## Features

- **Character Database:** Store and display Ninjago characters.
- **Add Characters:** Enter a character's name and elemental power.
- **Edit Characters:** Update existing character names and elemental powers.
- **Delete Characters:** Remove characters from the database.
- **Elemental Powers:** Explore information about different elemental abilities.
- **Seasons & Story:** Read about the adventures and history of the Ninjago universe.
- **Responsive Design:** Layout adjusts for desktop and mobile screens.
- **Custom Styling:** Dark background, gold accents, styled buttons, and interactive hover effects.

## Database Changes

The original database contained an `items` table with an `id` and `title` column.

For this project, I added a new database column:

| Column | Data Type | Purpose |
|---|---|---|
| `elementalpower` | TEXT | Stores the character's elemental power. |

The existing `title` column is used to store character names.

The application now saves and retrieves both the character name and elemental power. Both fields can also be edited.

## Technologies Used

- HTML
- CSS
- JavaScript
- Netlify Functions
- Netlify Database
- SQL
- GitHub
- Netlify

## Known Issues

- The character search field is displayed, but search filtering has not yet been implemented.
- The local development database and deployed Netlify database are separate.

## Project Purpose

This project was created as the final project for CISW 128. It demonstrates how to build and customize a CRUD web application using HTML, CSS, JavaScript, a database, and Netlify deployment.