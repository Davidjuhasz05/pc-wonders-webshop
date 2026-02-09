<a id="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">

  <h1 align="center">PC Wonders</h1>

</div>


<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
  </ol>
</details>


<!-- ABOUT THE PROJECT -->
## About The Project

PC Wonders is a simple web shop for a wide variety of PC components, made with only JavaScript and CSS. Users can browse items and filter by category (CPU, Motherboard, etc.), put the selected items in the shopping cart, and order the items after filling in their personal information.
<br />The app is 100% local, meaning the PC components and every other saved data are stored in JSON files.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


### Built With

* [![JavaScript]][JavaScript-url]
* [![Node.js]][Node-url]
* [![Express.js]][Express-url]
* [![CSS]][CSS-url]


<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* [Node.js][Node-url] installed

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/Davidjuhasz05/pc-wonders-webshop.git
cd pc-wonders-webshop
```

#### 2. Install Dependencies

```bash
cd server
npm install
```

#### 3. Start the Server

```bash
npm run dev
```

Open the link shown in the terminal in your browser.

#### 4. Stop the Server

After you are done, just press Ctrl + C to stop the process.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- USAGE EXAMPLES -->
## Usage

#### 1. You can browse available parts on the home page.
  * Optionally, you can select a category filter from the dropdown menu at the top of the page.
  * To put an item in your shopping cart, just click on the item and an "Add to shopping cart" button will show up.
  * To view your shopping cart, press the corresponding button at the top of the page.

#### 2. Shopping Cart:
  * Your shopping cart will list all the items you put in it, along with a checkout section.
  * You can delete any item from your shopping cart by clicking the Delete button under each item.
  * When you are ready to order, fill in the Checkout Information form, and click the Checkout button.
  * Your shopping cart items and your orders are saved in the `cart.json` and `orders.json` files in the server directory.

#### 3. Editor Page:

  * To view the editor page, you must enter the password "admin" before clicking on the "View editor page" button at the top of the home page.
  * Here you can edit the list of items however you like. Change the existing items' information, delete or add new products.

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/Davidjuhasz05/pc-wonders-webshop.svg?style=for-the-badge
[contributors-url]: https://github.com/Davidjuhasz05/pc-wonders-webshop/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Davidjuhasz05/pc-wonders-webshop.svg?style=for-the-badge
[forks-url]: https://github.com/Davidjuhasz05/pc-wonders-webshop/network/members
[stars-shield]: https://img.shields.io/github/stars/Davidjuhasz05/pc-wonders-webshop.svg?style=for-the-badge
[stars-url]: https://github.com/Davidjuhasz05/pc-wonders-webshop/stargazers
[issues-shield]: https://img.shields.io/github/issues/Davidjuhasz05/pc-wonders-webshop.svg?style=for-the-badge
[issues-url]: https://github.com/Davidjuhasz05/pc-wonders-webshop/issues
[license-shield]: https://img.shields.io/github/license/Davidjuhasz05/pc-wonders-webshop.svg?style=for-the-badge
[license-url]: https://github.com/Davidjuhasz05/pc-wonders-webshop/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/linkedin_username
[product-screenshot]: images/screenshot.png
<!-- Shields.io badges. You can a comprehensive list with many more badges at: https://github.com/inttter/md-badges -->
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[Vue.js]: https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D
[Vue-url]: https://vuejs.org/
[Angular.io]: https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white
[Angular-url]: https://angular.io/
[Svelte.dev]: https://img.shields.io/badge/Svelte-4A4A55?style=for-the-badge&logo=svelte&logoColor=FF3E00
[Svelte-url]: https://svelte.dev/
[Laravel.com]: https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white
[Laravel-url]: https://laravel.com
[Bootstrap.com]: https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white
[Bootstrap-url]: https://getbootstrap.com
[JQuery.com]: https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white
[JQuery-url]: https://jquery.com 
[JavaScript]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=JavaScript&logoColor=000
[JavaScript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
[Node.js]: https://img.shields.io/badge/Node.js-5DAE47?style=for-the-badge&logo=Node.js&logoColor=000
[Node-url]: https://nodejs.org/en
[Express.js]: https://img.shields.io/badge/Express.js-FFFFFF?style=for-the-badge&logo=Express&logoColor=000
[Express-url]: https://expressjs.com
[CSS]: https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=CSS
[CSS-url]: https://www.w3.org/Style/CSS/Overview.en.html