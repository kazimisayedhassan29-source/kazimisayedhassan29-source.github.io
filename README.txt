HASAN KAZEMI PORTFOLIO
======================

FILES
-----
index.html       Main page structure
css/style.css    All design, colors, responsive layout and animations
js/script.js     Personal data, skills, education, social links and interactions
assets/images/   Put your profile photo and project screenshots here

HOW TO RUN
----------
1. Extract the ZIP file.
2. Open the hasan-portfolio folder in Visual Studio Code.
3. Open index.html in your browser, or use the VS Code Live Server extension.
4. To edit your personal information, open js/script.js and edit portfolioData.

HOW TO ADD A PROFILE PHOTO
--------------------------
1. Put your photo in assets/images/ and name it profile.jpg.
2. In index.html, find the element with id="profileInitials".
3. Replace the initials div with:
   <img class="profile-photo" src="assets/images/profile.jpg" alt="Sayed Hasan Kazemi">
4. Add this CSS rule to css/style.css:
   .profile-photo { width:112px; height:112px; object-fit:cover; border-radius:50%; margin:26px auto 18px; display:block; }

HOW TO ADD SOCIAL LINKS
-----------------------
Open js/script.js and fill:
instagram: "https://instagram.com/yourusername"
linkedin: "https://linkedin.com/in/yourusername"
github: "https://github.com/yourusername"
whatsappNumber: "countrycodephonenumber" (digits only, no + or spaces)

HOW TO ADD PROJECTS
-------------------
The projects array is currently empty. Add project objects in js/script.js.
The projects section currently shows a placeholder message. A project-card renderer can be added when you have your first projects.

NOTE
----
All skill levels currently show Beginner, as requested. Change them in js/script.js when your experience grows.
