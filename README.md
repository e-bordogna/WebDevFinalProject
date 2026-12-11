# ECCS 2441 Web Development Course Website

A course website for current and prospective Ohio Northern University students. It introduces the course and professor and has the syllabus, topic overviews, exam study guides, and final project instructions into one place.

## Links 

Open [http://localhost:1337](http://localhost:1337) (http://localhost:1337/new-post) (http://localhost:1337/edit-posts)

## Pages
 Home - '/' - Course introduction and links to key pages 
 Syllabus - `/syllabus` - Course objectives, grading, and policies 
 Professor - `/professor` - Dr. Kropp’s biography and contact information 
 Course Resources - `/blog` - Class Overview posts, three midterm study guides, and final project instructions 

## Manage posts

- Open `/new-post` to create a post.
- Open `/edit-posts` and select a post to edit or delete it.

The post management pages are accessed by typing their URLs. They do not require a login, so run this version locally for the class demo.

## Project structure

- `config/routes.js` connects URLs to pages and controller actions.
- `api/controllers/PostController.js` lists, displays, creates, updates, and deletes posts.
- `api/models/Post.js` defines the title, content, and section stored for each post.
- `views/` contains the EJS pages and shared navigation layout.
- `assets/images/` and `assets/pdfs/` contain the site images and PDF resources.


