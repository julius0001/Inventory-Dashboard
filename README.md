# Product Inventory Dashboard

**React + Tailwind CSS Project Documentation**

---

## 1. Project Overview

The **Product Inventory Dashboard** is a frontend web application built using React and Tailwind CSS. It allows users to manage products in a small shop by performing key inventory operations such as adding, viewing, searching, and deleting products.

The system demonstrates core frontend development concepts including state management, component-based architecture, and responsive UI design.

---

## 2. Objectives

The main objectives of this project are:

* To understand and apply React component architecture
* To manage application state using React Hooks (`useState`)
* To manipulate and render dynamic data using arrays
* To implement user interactions such as form handling and search filtering
* To design a responsive UI using Tailwind CSS

---

## 3. Technologies Used

| Technology        | Purpose                 |
| ----------------- | ----------------------- |
| React (Vite)      | Frontend framework      |
| Tailwind CSS      | UI styling              |
| JavaScript (ES6+) | Logic and interactivity |
| HTML5             | Structure               |
| CSS3              | Styling foundation      |

---

## 4. System Architecture

The application follows a **component-based architecture**, where the UI is divided into reusable components.

### Main Components:

* **App.jsx**

  * Acts as the main controller
  * Manages global state (products, search)

* **ProductForm.jsx**

  * Handles product input
  * Manages form state
  * Sends data to parent component

* **ProductList.jsx**

  * Displays list of products
  * Handles delete functionality

* **SearchBar.jsx**

  * Filters products by name

* **Stats.jsx**

  * Displays total products and total quantity

---

## 5. Functional Requirements

### 5.1 Add Product

* Users can input:

  * Product Name
  * Category
  * Price
  * Quantity
* Product is added to the list dynamically

---

### 5.2 Display Products

* Products are displayed in a structured layout
* Each product shows:

  * Name
  * Category
  * Price
  * Quantity

---

### 5.3 Delete Product

* Each product has a delete button
* Clicking it removes the product from the list

---

### 5.4 Search Products

* Users can search products by name
* Results update in real-time

---

### 5.5 Inventory Statistics

* Displays:

  * Total number of products
  * Total quantity of all products

---

## 6. User Interface Design

The UI follows modern design principles:

* **Centered dashboard layout**
* **Card-based sections** (Form, Stats, Product List)
* **Styled buttons** (Primary and Danger actions)
* **Responsive layout** using Tailwind (`md:` breakpoints)
* **Readable typography and spacing**

---

## 7. Data Flow

1. User enters product details in the form
2. Data is stored in `formData` state
3. On submission, data is passed to `App.jsx`
4. Product is added to `products` array
5. UI re-renders automatically
6. Search filters products dynamically
7. Stats are calculated using array methods (`length`, `reduce`)

---

## 8. Testing

The application was tested for:

* Adding multiple products
* Deleting products
* Searching products
* Real-time statistics updates
* Responsive behavior across screen sizes

---

## 9. Challenges Faced

* Dependency conflicts between Vite and Tailwind plugin versions
* Handling controlled form inputs correctly
* Managing component communication using props
* Debugging blank screen errors caused by import/export issues

---

## 10. Future Improvements

* Add product editing functionality
* Store data using Local Storage or a database
* Integrate backend API (Node.js / Express)
* Add authentication system
* Improve UI with animations and icons

---

## 11.  Conclusion

The project successfully demonstrates the use of React for building dynamic and interactive web applications. It highlights important frontend concepts such as state management, reusable components, and responsive design.

This project serves as a strong foundation for building more advanced full-stack applications.

---

## 12. How to Run the Project

```bash
npm install
npm run dev
```

Then open the local development server in your browser.

---
