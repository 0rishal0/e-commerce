#  E-Commerce Website (Full Stack)

A production-ready full-stack e-commerce web application built using Django REST Framework and React.js, featuring JWT authentication, cart management, and secure Stripe payments.

This project demonstrates real-world full-stack development concepts including REST APIs, authentication, payments, and frontend-backend integration.

---

##  Features

- User authentication (Login & Register using JWT)
- Product listing with images
- Add to cart & remove from cart
- Buy now / Buy all functionality
- Stripe payment gateway integration
- Responsive UI using Bootstrap
- RESTful API architecture
- Secure backend with CORS handling

---

##  Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication
- Stripe API
 
### Database
- MySQL

### Frontend
- React.js
- Axios
- Bootstrap
- React Hooks

---



## 📸 Screenshots

### Home Page
![Home Page](screenshot/home_page.png)

### Product Listing
![Products](screenshot/products_page.png)

### Cart Page
![Cart](screenshot/cart_page.png)

### Stripe Payment
![Stripe](screenshot/stripe_interface.png)

### Sign up page
![Signup](screenshot/signup_page.png)

### Menubar
![Menubar](screenshot/side_menubar.png)

---


##  How to Run Locally

### Backend Setup (Django)

```bash
git clone https://github.com/your-username/e-commerce-website.git
cd e-commerce-website/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup (React)
```
cd frontend
npm install
npm start
```
---

##  Environment Variables

Create a `.env` file in the backend directory and add:

```env
SECRET_KEY=your_django_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
DATABASE_NAME=your_db_name
DATABASE_USER=your_db_user
DATABASE_PASSWORD=your_db_password
```

---

### Future Improvements

- Role-based access control (Admin & User dashboards)

- Product search, filtering, and sorting

- Order history and invoice generation

- Wishlist functionality

- Product reviews and ratings

- Email notifications for order confirmation

- Improved payment handling (refunds & webhooks)

- Performance optimization & caching (Redis)

- Dockerization for easier deployment

- Deployment on cloud platforms (AWS / Render)






