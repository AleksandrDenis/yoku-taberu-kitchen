# Yoku Taberu Kitchen · Edition 2

**Japanese home cooking, reimagined as an interactive cooking-school portfolio.**

[Open the live website](https://aleksandrdenis.github.io/yoku-taberu-kitchen/)

Yoku Taberu means “eat well”. The redesign retains the purpose of Denis Kudriavcev’s original Code Institute project: learning Japanese cooking from home, with sauce making and sushi making as its two signature courses.

## Experience

- **Home:** warm rice-paper palette, vermilion and deep green accents, editorial photography and typography, responsive navigation and clear paths into classes, recipes and the planner.
- **Classes:** the original 2-week / 4-lesson sauce course and 4-week / 8-lesson sushi course, enriched with illustrative lesson outlines and preselected planner links.
- **Recipe studio:** six original practice recipes; search by ingredient or name, category and saved filters, adjustable 1–8 servings, checked ingredients and an accessible recipe dialog.
- **My cooking plan:** select a course, starting date and twice-weekly practice pattern. Generate a schedule, check off lessons, save progress locally, download a text schedule or clear the plan.
- **Privacy:** portfolio demonstration only. No account, payment, real schedule, booking, email submission or analytics. The original form incorrectly submitted personal data via GET to a static confirmation page; it has been replaced with a genuinely functional local planner. Original #about, #classes, #contact and confirmation.html links remain valid.
- **Accessibility:** keyboard navigation, responsive layouts, visible focus, native dialog and details controls, labelled form inputs, status messages, reduced motion; no third-party font or script dependency.

## Run locally

Serve the repository root with any static web server, e.g. `python3 -m http.server 8000`, then open `http://localhost:8000`. The site runs without a build step.

Automated tests: `node --test tests/*.test.js`. Coverage includes calendar logic across year boundaries, serving scaling, recipe filters, data validation and progress state. Original photographic assets are preserved. No new external photo sources. Browser-tested recipe search/filter, saved recipe persistence, ingredient scaling (150 g to 300 g), ingredient checkbox, course deep link, eight-lesson weekend schedule across New Year, completion, save/reload, download and clear. Tested the 390 px-wide mobile viewport with the navigation and recipe-list layout; no horizontal overflow.

## Deployment

Published via GitHub Pages from the main branch and root directory. All pages use relative links, so the project works under its GitHub Pages subpath.

## Project history and credits

Original edition: [source at a3a5eea](https://github.com/AleksandrDenis/yoku-taberu-kitchen/tree/a3a5eea02c02c305f559b1131edd7a4e75e69bbf). Original images, wireframes, screenshots and historical README remain available in the Git history and the appendix below. The current images retain original project credits (iStock and Pexels). Recipe text and lesson outlines are newly written sample content, not a real school syllabus. Food illustrations use typography and simple original design elements. No actual chef endorsements, operational contact details or booking promises.

<details>
<summary>Original project documentation (historical)</summary>

# Yoku Taberu Kitchen <a name="top"></a>

The Yoku Taberu Kitchen website is a landing page for users who are looking to learn how to cook Japanese cuisine and perfect existing skills.

The Yoku Taberu Kitchen offers interactive lessons delivered through a live zoom session on a weekly basis.

Users of this website will be able to find all information they need to know about Yoku Taberu kitchen: About kitchen, classes, contact form and contact information.

This site is targeted towards users aged 18 and up who want to perfect and learn new skills in all aspects of Japanese dining.

![multi screen](/assets/readme-images/multi-screen.JPG)

The live link can be found here - [Yoku Taberu Kitchen](https://aleksandrdenis.github.io/yoku-taberu-kitchen/)

# Index
*  [UX](#ux)
*  [Features](#features)
*  [Testing](#testing)
*  [Deployment](#deployment)
*  [Languages and Programs](#languages-and-programs)
*  [Credits](#credits)
*  [Acknowledgements](#acknowledgements)

# UX
## Research
* New user goals
   * As a user i want to know what business is about.
   * I want to know about services offered.
   * I want to know how can i contact business.
* Returning User goals
   * I want find new classes and sign up.
   * I want find recepies.
   
* Owner gola
   *  Promote business.
   *  Raise conversion rate.
      
## Design
### Structure
The website is structured as one single scroll page divided in to: Landing image, About us, Classes and Contact us sections.

   ![wireframe](/assets/readme-images/wireframe.JPG)

### Color, Font and Images
* Three main high contrast colors were chosen for website red #ff0000, white #ffff and black #000000.
* Font i chose is Sawarabi Mincho resemble Japanese calligraphy and are implemented throughout the full site.
* All image chosen to complement the colors of the site.

# Features
* Navigation and Header
  * Logo with company name and tag line that quickly and efficiently sum up what the business is all about. Logo is located at the top left corner of the page and links to the top of the page.
  *  The other navigation links are to the right: Home, About, Classes and Contact each link directs user to different sections of the same page.
  *  Navigation links clear and easy navigate for user.
  
  
![header image](/assets/readme-images/header.JPG)

* The Landing page image
  * The landing text overlay provides the user with more information about what the site is for.
  * This section grabs the attention of the user with striking image.
  
![hero image](/assets/readme-images/hero-image.JPG) 
 
* The About Us section
  * The about us section gives a history of the company and explains its mission to the user.
  * This section shows the user important information about the business, how it operates and what users can learn.
  * It also provides a link to contact us section.
  
![about image](/assets/readme-images/about-image.JPG)

* The Classes section
  * This section shows what classes are available.
  * Section provides the user with clear information about each class, it's duration and how they run.
  * Featuring images related to each class. As well as providing a link to contact us section.
  
![classes image](/assets/readme-images/classes-image.JPG)              
 
* The Contact Us section
  * This section has a form to collect information from user and  allows the user to send a message directly to business owner.
  * The form collects user first name, last name and email address.
  * The contact form is valuable to the user it gives them ability to contact company for more information.
  * After successfully completing form user redirected to confirmation page.
  
  ![contact us image](/assets/readme-images/contact-image.JPG)
  
 * Confirmation page
      * Lets user know about successfully completing form.
 
  ![confirmation page](/assets/confirmation-page.JPG)
  
* The Footer
   * The footer includes social media icons for users to visit company on Facebook, Instagram and YouTube.
   * The footer includes phone number and address of the business.
   * The footer is valuable for users as it gives them the ability to interact with company over social media, phone and provides location.
      
   ![footer image](/assets/readme-images/footer-image.JPG) 

## Features Left to Implement
* Page with easy-to-follow recipes for user.
* Page with user reviews and comments.
* Add more classes  including prices
* Add blog page and email subscription.
* Page allowing the user directly to sign up for chosen class.
* Online payment option.
       
# Testing
* I tested that this website works with different browser Google Chrome, Firefox, Microsoft Edge and Safari.
* I tested that website works on Android operating system and IOS devices.
* I have manually tested all links in header, about us and lesson sections work.
* I have confirmed that all text is easy to read and understand.
* I have confirmed that the website is responsive to standard screen sizes.
* I have confirmed that contact us form works. Requires entries in every field, will only accept an email in the email field and send button works.
* I have confirmed all social media links in footer work and opens in a new tab.

## Bugs
* No bugs were found.   
   
# Validator Testing
* Accessibility
   * I confirmed that website preforms highly, running through Chrome's lighthouse devtools. Colors and fonts chosen easy to read.
 
![lighthouse validator image](/assets/readme-images/lighthouse-image.JPG)

* HTML
   * No errors were returned when passing the official [W3C](https://validator.w3.org/) validator.
   
   ![html validator image](/assets/readme-images/html-checker.JPG)
* CSS
   * No errors were found when passing through the official [Jigsaw](https://jigsaw.w3.org/css-validator/) validator.
   <p>
    <a href="https://jigsaw.w3.org/css-validator/check/referer">
        <img style="border:0;width:88px;height:31px"
            src="https://jigsaw.w3.org/css-validator/images/vcss"
            alt="Valid CSS!" />
   </a>
</p>

# Deployment
* The site was deployed to GitHub pages. The steps to deploy are as follows:
   * In GitHub repository, navigate to the settings tab.
   * From side menu select pages tab.
   * Once there select source branch:main, select folder/(root).
   * Click save, the page provided the link to the completed website.
   
The live link can be found here - [Yoku Taberu Kitchen](https://aleksandrdenis.github.io/yoku-taberu-kitchen/)

# Languages and programs
* HTML5
   * Used for structure.
* CSS
   * Used for styling.
* Adobe photoshop
   * Used for image editing.
* Balsamiq Wireframes
   * Used to create wire frame.

# Credits
## Code
* The code to centre text over image was taken from [W3Schools](https://www.w3schools.com/).
* Help with creating second line in logo was found on [Stack Overflow](https://stackoverflow.com/).

## Content
* The icons for social media the footer where taken from [Font Awesome](https://fontawesome.com/)
* Font used was taken from [Google Fonts](https://fonts.google.com/)

## Media
* Images for the websites were taken from [I Stock Photo](https://www.istockphoto.com/) and [Pexels](https://pexels.com).


# Acknowledgements
Special thank you to Sarah Taylor with helping to write text for the page and my mentor Adegbenga Adeye for his guidance.

### [Go To Top](#top)
              
    
                        

                  
              
 
 
 
 
              

</details>
