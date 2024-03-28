/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./public/js/navbar.js":
/*!*****************************!*\
  !*** ./public/js/navbar.js ***!
  \*****************************/
/***/ (() => {

eval("document.addEventListener(\"DOMContentLoaded\", function () {\n  document.getElementById(\"menu-btn\").addEventListener(\"click\", function () {\n    document.getElementById(\"navbar\").classList.toggle(\"hidden\");\n  });\n});\ndocument.addEventListener(\"DOMContentLoaded\", function () {\n  document.getElementById(\"menu-btn\").addEventListener(\"click\", function () {\n    var navbar = document.getElementById(\"navbar\");\n    if (navbar.classList.contains(\"translate-x-full\")) {\n      navbar.classList.remove(\"translate-x-full\");\n      navbar.classList.remove(\"hidden\");\n    } else {\n      navbar.classList.add(\"translate-x-full\");\n      setTimeout(function () {\n        return navbar.classList.add(\"hidden\");\n      }, 400); // Attendre la fin de la transition pour ajouter \"hidden\"\n    }\n  });\n});\n\n//# sourceURL=webpack://myportfolio/./public/js/navbar.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./public/js/navbar.js"]();
/******/ 	
/******/ })()
;