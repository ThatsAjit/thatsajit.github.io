// Feature and scenario titles, extracted from each repository's .feature files.
// Regenerate after adding scenarios (see README).
const SCENARIOS = {
 "banking-playwright-dotnet": [
  {
   "feature": "Deposits, withdrawals and transaction history",
   "scenarios": [
    "Deposit increases the balance and shows a success message",
    "Withdrawal within the balance decreases it and shows a success message",
    "Withdrawal above the balance is rejected and the balance is unchanged",
    "Transactions list shows a credit and a debit in order",
    "Reset clears the transaction history",
    "Deposits are tracked per account"
   ]
  },
  {
   "feature": "Account opening, currency and transaction history",
   "scenarios": [
    "An account opened in Pound shows that currency when the customer logs in",
    "The customers list shows the newly opened account against the customer",
    "Clicking the date header lists the newest transaction first",
    "Going back from the transactions list keeps the balance",
    "The Home button on the account page returns to the landing page"
   ]
  },
  {
   "feature": "Customer login",
   "scenarios": [
    "Customer dropdown lists the five seed customers",
    "Logging in shows the welcome name, first account, zero balance and currency",
    "Customer can switch between their accounts",
    "Logout returns to the customer login page"
   ]
  },
  {
   "feature": "Customers list",
   "scenarios": [
    "The customers list has five columns",
    "Searching by post code finds one customer",
    "Searching by account number finds its owner",
    "A search with no match leaves the list empty",
    "Clearing the search brings every customer back",
    "The First Name header sorts Z to A and then A to Z",
    "The Post Code header sorts the list by post code",
    "A deleted customer can no longer log in"
   ]
  },
  {
   "feature": "New customer end to end",
   "scenarios": [
    "A customer created by the manager can log in, deposit and see the transaction"
   ]
  },
  {
   "feature": "Account forms and new customers",
   "scenarios": [
    "The Open Account form offers three currencies",
    "The Open Account form lists every seed customer",
    "A new customer without an account is asked to open one",
    "Withdrawing the whole balance leaves zero",
    "The deposit and withdrawal forms label the amount field",
    "An empty deposit is blocked by the form"
   ]
  },
  {
   "feature": "Bank manager",
   "scenarios": [
    "Adding a customer shows a success alert with the new id",
    "Adding an existing customer is rejected as a duplicate",
    "Opening an account for a customer shows the new account number",
    "Customers list shows the seed customers with their accounts",
    "Search filters the customers list",
    "Deleting a customer removes the row"
   ]
  }
 ],
 "banking-restassured-java": [
  {
   "feature": "Accounts",
   "scenarios": [
    "An account can be fetched by id",
    "An unknown account returns 404 with an error code",
    "A customer's accounts are listed",
    "Calls without an API key are rejected"
   ]
  },
  {
   "feature": "Debit cards",
   "scenarios": [
    "A debit card is issued for an account",
    "A card cannot be issued for an unknown account",
    "A payment with an active card is approved",
    "A frozen card declines payments",
    "The daily limit can be changed within the maximum",
    "A daily limit above the maximum is rejected",
    "An unknown card returns 404"
   ]
  },
  {
   "feature": "Personal loans",
   "scenarios": [
    "A loan within the limit is approved with its instalment",
    "A loan above the personal limit is refused",
    "A term longer than five years is not offered",
    "An application without an amount is rejected",
    "A customer with a loan in arrears cannot borrow again",
    "A loan is fetched with its outstanding balance",
    "The repayment schedule adds up to the loan",
    "A part repayment reduces the outstanding balance",
    "Repaying the outstanding balance settles the loan once",
    "A repayment above the outstanding balance is refused",
    "An unknown loan returns 404"
   ]
  },
  {
   "feature": "Deposits, withdrawals and transfers",
   "scenarios": [
    "A deposit is booked and increases the balance",
    "A deposit of zero is rejected",
    "A withdrawal within the balance is booked as a debit",
    "A withdrawal above the balance is refused",
    "A transfer between two accounts completes with a reference",
    "A transfer to an unknown account fails",
    "A transfer without a destination account is rejected"
   ]
  },
  {
   "feature": "Standing orders",
   "scenarios": [
    "A monthly standing order is set up as active",
    "A standing order with a zero amount is rejected",
    "A standing order starting in the past is refused",
    "An account's standing orders are listed",
    "Cancelling a standing order marks it cancelled",
    "Cancelling the same standing order twice is a conflict",
    "An unknown standing order returns 404"
   ]
  },
  {
   "feature": "Transaction history",
   "scenarios": [
    "The full statement lists every transaction",
    "The statement can be filtered to debits"
   ]
  }
 ],
 "banking-selenium-java": [
  {
   "feature": "Deposits, withdrawals and transaction history",
   "scenarios": [
    "Deposit increases the balance and shows a success message",
    "Withdrawal within the balance decreases it and shows a success message",
    "Withdrawal above the balance is rejected and the balance is unchanged",
    "Transactions list shows a credit and a debit in order",
    "Reset clears the transaction history",
    "Deposits are tracked per account"
   ]
  },
  {
   "feature": "Account opening, currency and transaction history",
   "scenarios": [
    "An account opened in Pound shows that currency when the customer logs in",
    "The customers list shows the newly opened account against the customer",
    "Clicking the date header lists the newest transaction first",
    "Going back from the transactions list keeps the balance",
    "The Home button on the account page returns to the landing page"
   ]
  },
  {
   "feature": "Customer login",
   "scenarios": [
    "Customer dropdown lists the five seed customers",
    "Logging in shows the welcome name, first account, zero balance and currency",
    "Customer can switch between their accounts",
    "Logout returns to the customer login page"
   ]
  },
  {
   "feature": "Customers list",
   "scenarios": [
    "The customers list has five columns",
    "Searching by post code finds one customer",
    "Searching by account number finds its owner",
    "A search with no match leaves the list empty",
    "Clearing the search brings every customer back",
    "The First Name header sorts Z to A and then A to Z",
    "The Post Code header sorts the list by post code",
    "A deleted customer can no longer log in"
   ]
  },
  {
   "feature": "New customer end to end",
   "scenarios": [
    "A customer created by the manager can log in, deposit and see the transaction"
   ]
  },
  {
   "feature": "Account forms and new customers",
   "scenarios": [
    "The Open Account form offers three currencies",
    "The Open Account form lists every seed customer",
    "A new customer without an account is asked to open one",
    "Withdrawing the whole balance leaves zero",
    "The deposit and withdrawal forms label the amount field",
    "An empty deposit is blocked by the form"
   ]
  },
  {
   "feature": "Bank manager",
   "scenarios": [
    "Adding a customer shows a success alert with the new id",
    "Adding an existing customer is rejected as a duplicate",
    "Opening an account for a customer shows the new account number",
    "Customers list shows the seed customers with their accounts",
    "Search filters the customers list",
    "Deleting a customer removes the row"
   ]
  }
 ],
 "ecommerce-playwright-dotnet": [
  {
   "feature": "Customer account and contact",
   "scenarios": [
    "Signing up a new user shows a success alert",
    "Signing up with a username that is taken is rejected",
    "Logging in greets the user and offers Log out",
    "Logging in with the wrong password is rejected",
    "Logging in as an unknown user is rejected",
    "Logging out brings back the Log in link",
    "The contact form thanks the sender"
   ]
  },
  {
   "feature": "Shopping cart",
   "scenarios": [
    "A product added from its detail page appears in the cart",
    "Cart total is the sum of all items added",
    "Deleting an item removes it and updates the total",
    "A fresh session has an empty cart"
   ]
  },
  {
   "feature": "Product catalog",
   "scenarios": [
    "Catalog loads with a page of products",
    "Filtering by category shows only that category",
    "Filtering by Phones shows only phones",
    "Next and Previous move between catalog pages"
   ]
  },
  {
   "feature": "Checkout",
   "scenarios": [
    "Place Order modal shows the cart total",
    "Completing the order form shows a purchase confirmation",
    "Purchase without name and card is rejected"
   ]
  },
  {
   "feature": "Pop-up forms",
   "scenarios": [
    "The Sign up form asks for a username and a password",
    "The Log in form asks for a username and a password",
    "The Contact form asks for an e-mail, a name and a message",
    "The Place order form asks for the buyer and card details",
    "Signing up with a blank form is rejected",
    "Logging in with a blank form is rejected",
    "The <form> form closes with its Close button",
    "The cart is empty again after a completed purchase"
   ]
  },
  {
   "feature": "Product details",
   "scenarios": [
    "Product page shows the same name and price as the catalog card",
    "Adding a product shows a confirmation alert"
   ]
  },
  {
   "feature": "Store front",
   "scenarios": [
    "The category menu lists phones, laptops and monitors",
    "The carousel rotates through three slides",
    "A visitor sees the full navigation bar",
    "The footer shows the shop's story and contact details",
    "The About us link opens the video modal",
    "An empty cart still shows its column headings",
    "The Home link leads from a product back to the catalog"
   ]
  }
 ],
 "ecommerce-restassured-java": [
  {
   "feature": "Customer authentication",
   "scenarios": [
    "Logging in with the demo credentials returns tokens and the user",
    "Logging in with a wrong password is rejected",
    "The profile endpoint returns the logged-in user",
    "The profile endpoint rejects anonymous calls"
   ]
  },
  {
   "feature": "Cart changes and product details",
   "scenarios": [
    "Listing carts pages through them",
    "Merging products into a cart keeps what was already there",
    "Replacing a cart's products leaves only the new ones",
    "Deleting a cart marks it as deleted",
    "Fetching an unknown cart returns 404 with a message",
    "Selecting fields returns only those fields and the id",
    "Products sorted by rating come highest first",
    "A product carries its reviews and shipping terms"
   ]
  },
  {
   "feature": "Shopping carts",
   "scenarios": [
    "Creating a cart computes quantities and totals",
    "An existing cart can be fetched by id",
    "A user's carts all belong to that user"
   ]
  },
  {
   "feature": "Customer directory",
   "scenarios": [
    "Listing customers pages through the directory",
    "A customer can be fetched by id",
    "Searching customers by name returns only matches",
    "Customers can be filtered on a nested attribute",
    "Adding a customer returns a new id and echoes the details",
    "Fetching an unknown customer returns 404 with a message"
   ]
  },
  {
   "feature": "Product administration",
   "scenarios": [
    "Adding a product returns a new id and echoes the product",
    "Updating a product changes the given fields and keeps the rest",
    "Deleting a product marks it as deleted"
   ]
  },
  {
   "feature": "Product catalogue",
   "scenarios": [
    "Listing products pages through the catalogue",
    "A product can be fetched by id",
    "Fetching an unknown product returns 404 with a message",
    "Search returns only matching products",
    "The category list includes the main shop categories",
    "Products of a category all carry that category",
    "Products can be sorted by price ascending"
   ]
  },
  {
   "feature": "Sessions and refused requests",
   "scenarios": [
    "Refreshing a session returns a new pair of tokens",
    "The refreshed access token opens the profile",
    "A made-up refresh token is forbidden",
    "Refreshing without a token is unauthorised",
    "A made-up access token does not open the profile",
    "Logging in without a password is a bad request",
    "A cart without products is refused",
    "A cart without a user is refused",
    "A cart for an unknown user is not found",
    "Paging past the last product returns an empty page with the real total",
    "A search with no match returns an empty list and a total of zero",
    "A search can be paged and trimmed to the fields a client needs"
   ]
  }
 ],
 "ecommerce-selenium-java": [
  {
   "feature": "Customer account and contact",
   "scenarios": [
    "Signing up a new user shows a success alert",
    "Signing up with a username that is taken is rejected",
    "Logging in greets the user and offers Log out",
    "Logging in with the wrong password is rejected",
    "Logging in as an unknown user is rejected",
    "Logging out brings back the Log in link",
    "The contact form thanks the sender"
   ]
  },
  {
   "feature": "Shopping cart",
   "scenarios": [
    "A product added from its detail page appears in the cart",
    "Cart total is the sum of all items added",
    "Deleting an item removes it and updates the total",
    "A fresh session has an empty cart"
   ]
  },
  {
   "feature": "Product catalog",
   "scenarios": [
    "Catalog loads with a page of products",
    "Filtering by category shows only that category",
    "Filtering by Phones shows only phones",
    "Next and Previous move between catalog pages"
   ]
  },
  {
   "feature": "Checkout",
   "scenarios": [
    "Place Order modal shows the cart total",
    "Completing the order form shows a purchase confirmation",
    "Purchase without name and card is rejected"
   ]
  },
  {
   "feature": "Pop-up forms",
   "scenarios": [
    "The Sign up form asks for a username and a password",
    "The Log in form asks for a username and a password",
    "The Contact form asks for an e-mail, a name and a message",
    "The Place order form asks for the buyer and card details",
    "Signing up with a blank form is rejected",
    "Logging in with a blank form is rejected",
    "The <form> form closes with its Close button",
    "The cart is empty again after a completed purchase"
   ]
  },
  {
   "feature": "Product details",
   "scenarios": [
    "Product page shows the same name and price as the catalog card",
    "Adding a product shows a confirmation alert"
   ]
  },
  {
   "feature": "Store front",
   "scenarios": [
    "The category menu lists phones, laptops and monitors",
    "The carousel rotates through three slides",
    "A visitor sees the full navigation bar",
    "The footer shows the shop's story and contact details",
    "The About us link opens the video modal",
    "An empty cart still shows its column headings",
    "The Home link leads from a product back to the catalog"
   ]
  }
 ],
 "enterprise-playwright-dotnet": [
  {
   "feature": "User management (Admin)",
   "scenarios": [
    "User management lists system users",
    "The Admin account can be found by username",
    "Searching for an unknown username finds nothing"
   ]
  },
  {
   "feature": "Dashboard, directory and My Info",
   "scenarios": [
    "The dashboard shows the standard widgets",
    "Quick Launch offers the leave and time shortcuts",
    "The Leave List shortcut opens the leave list",
    "The directory lists employees as cards",
    "My Info opens the signed-in user's personal details"
   ]
  },
  {
   "feature": "Login",
   "scenarios": [
    "Login page shows the demo account hint",
    "Logging in with the demo account opens the dashboard",
    "Logging in with wrong credentials shows an error",
    "Logout returns to the login page"
   ]
  },
  {
   "feature": "Employee management (PIM)",
   "scenarios": [
    "Employee list shows existing records",
    "Adding an employee opens their personal details",
    "A newly added employee can be found by employee id",
    "Searching for an unknown employee id finds nothing",
    "First and last name are required to add an employee"
   ]
  },
  {
   "feature": "User menu, menu search and protected screens",
   "scenarios": [
    "The user menu offers four actions",
    "About shows the company and version details",
    "Support points to the help e-mail address",
    "Change Password opens the form for the signed-in user",
    "A confirmation that differs from the new password is flagged",
    "Searching the main menu narrows it to the matching modules",
    "Maintenance asks for the administrator password again"
   ]
  }
 ],
 "enterprise-restassured-java": [
  {
   "feature": "Administration",
   "scenarios": [
    "Job titles are listed with ids and names",
    "A job title can be created and deleted",
    "A duplicate job title is rejected",
    "The administrator account is listed with the Admin role"
   ]
  },
  {
   "feature": "Emergency contacts and reference data",
   "scenarios": [
    "An emergency contact can be added to an employee",
    "The emergency contacts of an employee are listed with a total",
    "An emergency contact needs a name",
    "Deleting an emergency contact empties the list",
    "Employment statuses are listed with ids and names",
    "Locations are listed with their city and country"
   ]
  },
  {
   "feature": "Employee validation",
   "scenarios": [
    "A duplicate employee id is rejected",
    "A missing first name is rejected",
    "An employee id longer than ten characters is rejected"
   ]
  },
  {
   "feature": "Employee records (PIM)",
   "scenarios": [
    "The employee list is paged and reports the total",
    "Creating an employee returns the record with an employee number",
    "A created employee can be found by employee id",
    "Personal details can be read and updated",
    "Deleting an employee removes the record",
    "An unknown employee number is reported as an invalid parameter"
   ]
  },
  {
   "feature": "Qualifications and organisation structure",
   "scenarios": [
    "Skills are listed a page at a time with a total",
    "A skill can be created, renamed and deleted",
    "A duplicate skill name is rejected",
    "A skill needs a name",
    "An unknown skill is reported as not found",
    "Nationalities are paged in alphabetical order",
    "The <catalogue> catalogue is listed with ids and names",
    "Sub units form a tree under one root"
   ]
  },
  {
   "feature": "Session and access control",
   "scenarios": [
    "Logging in with the demo credentials redirects to the dashboard and opens the API",
    "Logging in with a wrong password returns to the login page",
    "API calls without a session are rejected"
   ]
  }
 ],
 "enterprise-selenium-java": [
  {
   "feature": "User management (Admin)",
   "scenarios": [
    "User management lists system users",
    "The Admin account can be found by username",
    "Searching for an unknown username finds nothing"
   ]
  },
  {
   "feature": "Dashboard, directory and My Info",
   "scenarios": [
    "The dashboard shows the standard widgets",
    "Quick Launch offers the leave and time shortcuts",
    "The Leave List shortcut opens the leave list",
    "The directory lists employees as cards",
    "My Info opens the signed-in user's personal details"
   ]
  },
  {
   "feature": "Login",
   "scenarios": [
    "Login page shows the demo account hint",
    "Logging in with the demo account opens the dashboard",
    "Logging in with wrong credentials shows an error",
    "Logout returns to the login page"
   ]
  },
  {
   "feature": "Employee management (PIM)",
   "scenarios": [
    "Employee list shows existing records",
    "Adding an employee opens their personal details",
    "A newly added employee can be found by employee id",
    "Searching for an unknown employee id finds nothing",
    "First and last name are required to add an employee"
   ]
  },
  {
   "feature": "User menu, menu search and protected screens",
   "scenarios": [
    "The user menu offers four actions",
    "About shows the company and version details",
    "Support points to the help e-mail address",
    "Change Password opens the form for the signed-in user",
    "A confirmation that differs from the new password is flagged",
    "Searching the main menu narrows it to the matching modules",
    "Maintenance asks for the administrator password again"
   ]
  }
 ],
 "health-playwright-dotnet": [
  {
   "feature": "Access control and page furniture",
   "scenarios": [
    "A visitor who opens a patient page directly is sent to the home page",
    "After logging out the history page is closed again",
    "The menu opens with the toggle and closes with its close button",
    "The footer shows three social icons",
    "The footer copyright names the clinic and a year",
    "Each healthcare program is carried to the confirmation",
    "Hospital readmission that is ticked and then unticked is not applied"
   ]
  },
  {
   "feature": "Book an appointment",
   "scenarios": [
    "Facility dropdown lists the three centers",
    "Booking with every field set shows a matching confirmation",
    "Booking with only the required date keeps the defaults",
    "Visit date is required",
    "Go to Homepage returns to the home page after booking"
   ]
  },
  {
   "feature": "Site content and form behaviour",
   "scenarios": [
    "The home page shows the clinic's name and tagline",
    "The footer shows the clinic's contact details",
    "The login page shows the demo account in read-only fields",
    "Logging in with blank credentials shows the error",
    "A failed submit keeps the chosen facility, program and comment",
    "Focusing the visit date opens a date picker",
    "The confirmation explains that the appointment has been booked"
   ]
  },
  {
   "feature": "Appointment history",
   "scenarios": [
    "A fresh session has no appointment history",
    "A booked appointment appears in the history",
    "Several bookings are listed in order"
   ]
  },
  {
   "feature": "Patient login",
   "scenarios": [
    "Make Appointment without logging in redirects to the login page",
    "Logging in with the demo account opens the appointment form",
    "Logging in with wrong credentials shows an error",
    "Logout returns to the home page"
   ]
  },
  {
   "feature": "Menu navigation and profile",
   "scenarios": [
    "A logged-in patient sees Home, History, Profile and Logout in the menu",
    "A visitor sees only Home and Login in the menu",
    "The profile page is still under construction",
    "Going Home from the menu keeps the session, so Make Appointment shows the form instead of the login",
    "A fresh appointment form has the default values"
   ]
  }
 ],
 "health-restassured-java": [
  {
   "feature": "Appointments",
   "scenarios": [
    "Booking a free slot creates the appointment",
    "Booking a taken slot is refused",
    "Booking for an unknown patient fails",
    "An appointment can be fetched by id",
    "Cancelling an appointment changes its status",
    "Cancelling twice is refused",
    "An unknown appointment returns 404"
   ]
  },
  {
   "feature": "Doctors and patients",
   "scenarios": [
    "All doctors are listed",
    "Doctors can be filtered by specialty",
    "A patient can be fetched by id",
    "An unknown patient returns 404",
    "A new patient is registered with an id",
    "Registering without a date of birth is rejected",
    "Calls without an API key are rejected"
   ]
  },
  {
   "feature": "Invoices",
   "scenarios": [
    "Invoicing an appointment splits the total between the insurer and the patient",
    "Invoicing a cancelled appointment is refused",
    "An invoice is fetched by its id",
    "Paying the patient's share in full settles the invoice",
    "A part payment is refused",
    "A settled invoice cannot be paid twice",
    "A patient's invoices are listed with the outstanding balance",
    "An unknown invoice returns 404"
   ]
  },
  {
   "feature": "Lab orders",
   "scenarios": [
    "Ordering tests for a booked appointment creates a lab order",
    "Ordering tests for a cancelled appointment is refused",
    "Ordering without any test is rejected",
    "A completed lab order carries its results with reference ranges",
    "Results of an order still being processed are not available yet",
    "A patient's lab orders are listed",
    "An unknown lab order returns 404"
   ]
  },
  {
   "feature": "Prescriptions",
   "scenarios": [
    "Prescribing for a booked appointment issues an active prescription valid for 30 days",
    "Prescribing for a cancelled appointment is refused",
    "Prescribing without a dosage is rejected",
    "A patient's prescriptions are listed with their status",
    "The last refill uses the prescription up",
    "An unknown prescription returns 404",
    "Prescriptions of an unknown patient return 404"
   ]
  }
 ],
 "health-selenium-java": [
  {
   "feature": "Access control and page furniture",
   "scenarios": [
    "A visitor who opens a patient page directly is sent to the home page",
    "After logging out the history page is closed again",
    "The menu opens with the toggle and closes with its close button",
    "The footer shows three social icons",
    "The footer copyright names the clinic and a year",
    "Each healthcare program is carried to the confirmation",
    "Hospital readmission that is ticked and then unticked is not applied"
   ]
  },
  {
   "feature": "Book an appointment",
   "scenarios": [
    "Facility dropdown lists the three centers",
    "Booking with every field set shows a matching confirmation",
    "Booking with only the required date keeps the defaults",
    "Visit date is required",
    "Go to Homepage returns to the home page after booking"
   ]
  },
  {
   "feature": "Site content and form behaviour",
   "scenarios": [
    "The home page shows the clinic's name and tagline",
    "The footer shows the clinic's contact details",
    "The login page shows the demo account in read-only fields",
    "Logging in with blank credentials shows the error",
    "A failed submit keeps the chosen facility, program and comment",
    "Focusing the visit date opens a date picker",
    "The confirmation explains that the appointment has been booked"
   ]
  },
  {
   "feature": "Appointment history",
   "scenarios": [
    "A fresh session has no appointment history",
    "A booked appointment appears in the history",
    "Several bookings are listed in order"
   ]
  },
  {
   "feature": "Patient login",
   "scenarios": [
    "Make Appointment without logging in redirects to the login page",
    "Logging in with the demo account opens the appointment form",
    "Logging in with wrong credentials shows an error",
    "Logout returns to the home page"
   ]
  },
  {
   "feature": "Menu navigation and profile",
   "scenarios": [
    "A logged-in patient sees Home, History, Profile and Logout in the menu",
    "A visitor sees only Home and Login in the menu",
    "The profile page is still under construction",
    "Going Home from the menu keeps the session, so Make Appointment shows the form instead of the login",
    "A fresh appointment form has the default values"
   ]
  }
 ],
 "insurance-playwright-dotnet": [
  {
   "feature": "Field rules of the insurance form",
   "scenarios": [
    "The list price must be at least 500",
    "The annual mileage cannot exceed 100000",
    "The license plate number is limited to ten characters",
    "A motorcycle's cylinder capacity must be between 1 and 2000",
    "A truck's total weight must be between 100 and 50000",
    "A first name may only contain letters",
    "A street address needs at least three characters",
    "A zip code needs four to eight digits",
    "The website must be a valid URL",
    "A phone number needs eight to fifteen digits",
    "A username needs at least four characters",
    "A password needs a number, an uppercase and a lowercase letter"
   ]
  },
  {
   "feature": "Enter insurant and product data",
   "scenarios": [
    "Valid insurant data leads to the product data step",
    "Insurant must be between 18 and 70 years of age",
    "Zip code must be digits",
    "Valid product data leads to the price options",
    "Start date must be more than one month in the future"
   ]
  },
  {
   "feature": "Form choices and step progress",
   "scenarios": [
    "The fuel type dropdown offers five fuels",
    "The insurant step offers the occupations and hobbies",
    "The product step offers damage cover, courtesy car and optional products",
    "The insurance sum ranges from three to thirty-five million in nine steps",
    "The merit rating runs from Super Bonus to Malus 17",
    "A fresh form flags missing fields on the vehicle step",
    "Valid vehicle data clears the vehicle step's missing-field count"
   ]
  },
  {
   "feature": "Select a price option and send the quote",
   "scenarios": [
    "Any price option can be selected",
    "Sending the quote with valid contact details succeeds",
    "Confirm password must match the password",
    "E-mail must be a valid address"
   ]
  },
  {
   "feature": "Vehicle types and price plans",
   "scenarios": [
    "The home page offers insurance for four vehicle types",
    "The motorcycle form asks for the model and cylinder capacity",
    "The truck form asks for payload and total weight",
    "A truck's payload must be between 1 and 1000",
    "The camper form asks for payload, total weight and right hand drive",
    "Going back to the vehicle step keeps the entered data",
    "The price table compares the plans on claims discount and worldwide cover"
   ]
  },
  {
   "feature": "Enter vehicle data",
   "scenarios": [
    "Make dropdown offers the supported manufacturers",
    "Valid vehicle data leads to the insurant data step",
    "Engine performance outside the allowed range is rejected",
    "Date of manufacture must be in the past"
   ]
  }
 ],
 "insurance-restassured-java": [
  {
   "feature": "Claims",
   "scenarios": [
    "A claim on an active policy is submitted",
    "A claim on a cancelled policy is refused",
    "A claim on an unknown policy fails",
    "A claim without an amount is rejected",
    "A claim's status can be followed",
    "An unknown claim returns 404"
   ]
  },
  {
   "feature": "Policy endorsements",
   "scenarios": [
    "An address change is applied at no cost",
    "A dearer vehicle is charged pro rata for the days remaining",
    "A lower mileage is refunded pro rata",
    "An endorsement cannot take effect in the past",
    "An endorsement cannot take effect after the policy ends",
    "An unsupported endorsement type is rejected",
    "A cancelled policy cannot be changed",
    "A policy's endorsements are listed with the net adjustment",
    "An endorsement is fetched by id",
    "Endorsements of an unknown policy return 404",
    "An unknown endorsement returns 404"
   ]
  },
  {
   "feature": "Premium payments",
   "scenarios": [
    "A monthly plan splits the premium into twelve equal instalments",
    "A quarterly plan splits the premium into four instalments",
    "An unsupported frequency is rejected",
    "An instalment is paid once",
    "An overdue instalment carries a late fee",
    "A cancelled policy cannot get a payment plan",
    "A payment plan for an unknown policy returns 404"
   ]
  },
  {
   "feature": "Quotes and policies",
   "scenarios": [
    "A comprehensive quote for an experienced driver uses the base premium",
    "A young driver pays a surcharge",
    "Third-party cover is cheaper",
    "A quote without a coverage type is rejected",
    "A policy is issued from a fresh quote",
    "A policy cannot be issued from an expired quote",
    "A policy can be fetched by number",
    "Cancelling a policy changes its status",
    "Calls without an API key are rejected"
   ]
  },
  {
   "feature": "Renewals and named drivers",
   "scenarios": [
    "A renewal offer is made for a policy nearing its end",
    "A cancelled policy cannot be renewed",
    "A renewal is not open while more than 60 days remain",
    "Accepting the offer issues the next policy",
    "An offer cannot be accepted twice",
    "A named driver can be added to a policy",
    "A named driver must be at least 18",
    "The named drivers of a policy are listed",
    "Drivers cannot be added to an unknown policy"
   ]
  }
 ],
 "insurance-selenium-java": [
  {
   "feature": "Field rules of the insurance form",
   "scenarios": [
    "The list price must be at least 500",
    "The annual mileage cannot exceed 100000",
    "The license plate number is limited to ten characters",
    "A motorcycle's cylinder capacity must be between 1 and 2000",
    "A truck's total weight must be between 100 and 50000",
    "A first name may only contain letters",
    "A street address needs at least three characters",
    "A zip code needs four to eight digits",
    "The website must be a valid URL",
    "A phone number needs eight to fifteen digits",
    "A username needs at least four characters",
    "A password needs a number, an uppercase and a lowercase letter"
   ]
  },
  {
   "feature": "Enter insurant and product data",
   "scenarios": [
    "Valid insurant data leads to the product data step",
    "Insurant must be between 18 and 70 years of age",
    "Zip code must be digits",
    "Valid product data leads to the price options",
    "Start date must be more than one month in the future"
   ]
  },
  {
   "feature": "Form choices and step progress",
   "scenarios": [
    "The fuel type dropdown offers five fuels",
    "The insurant step offers the occupations and hobbies",
    "The product step offers damage cover, courtesy car and optional products",
    "The insurance sum ranges from three to thirty-five million in nine steps",
    "The merit rating runs from Super Bonus to Malus 17",
    "A fresh form flags missing fields on the vehicle step",
    "Valid vehicle data clears the vehicle step's missing-field count"
   ]
  },
  {
   "feature": "Select a price option and send the quote",
   "scenarios": [
    "Any price option can be selected",
    "Sending the quote with valid contact details succeeds",
    "Confirm password must match the password",
    "E-mail must be a valid address"
   ]
  },
  {
   "feature": "Vehicle types and price plans",
   "scenarios": [
    "The home page offers insurance for four vehicle types",
    "The motorcycle form asks for the model and cylinder capacity",
    "The truck form asks for payload and total weight",
    "A truck's payload must be between 1 and 1000",
    "The camper form asks for payload, total weight and right hand drive",
    "Going back to the vehicle step keeps the entered data",
    "The price table compares the plans on claims discount and worldwide cover"
   ]
  },
  {
   "feature": "Enter vehicle data",
   "scenarios": [
    "Make dropdown offers the supported manufacturers",
    "Valid vehicle data leads to the insurant data step",
    "Engine performance outside the allowed range is rejected",
    "Date of manufacture must be in the past"
   ]
  }
 ],
 "logistics-playwright-dotnet": [
  {
   "feature": "Account pages",
   "scenarios": [
    "The home link in the top bar leads to the login page",
    "The login form asks for an e-mail address and a password",
    "Forgot Your Password opens the password reset form",
    "The Register link opens the registration form",
    "Every registration field is required",
    "The e-mail field only accepts an e-mail address",
    "The BlazeDemo brand link returns to the search page"
   ]
  },
  {
   "feature": "Flight booking",
   "scenarios": [
    "Choosing a flight opens the purchase page with a reservation summary",
    "Purchase page offers the card types",
    "Completing the purchase form shows a confirmation",
    "Remember me can be ticked before purchase",
    "The demo accepts an empty purchase form"
   ]
  },
  {
   "feature": "Flight results and checkout details",
   "scenarios": [
    "The results headers name the searched cities and every route lists five flights",
    "The flights are operated by four airlines",
    "The purchase form pre-fills the card expiry and leaves Remember me unticked",
    "The purchase form hints every text field with a placeholder",
    "The confirmation JSON mirrors the confirmation table",
    "The brand link on the confirmation page returns to the search page"
   ]
  },
  {
   "feature": "Fares and the destination of the week",
   "scenarios": [
    "Every fare on the results page is a positive amount",
    "The cheapest flight on a route can be chosen",
    "The total cost is the price plus the fees and taxes",
    "The destination of the week opens the vacation page",
    "The brand link returns from the results to the search page"
   ]
  },
  {
   "feature": "Flight search",
   "scenarios": [
    "Home page lists departure and destination cities",
    "Searching a route shows the flights for that route",
    "Every flight shows number, airline, times and a price"
   ]
  }
 ],
 "logistics-restassured-java": [
  {
   "feature": "Claims",
   "scenarios": [
    "Filing a damage claim for a delivered shipment opens a claim",
    "A claim above the declared value is rejected",
    "A claim without an amount is rejected",
    "A damage claim needs the shipment to be delivered first",
    "A lost-parcel claim can be filed while the shipment is still in transit",
    "A claim is fetched by its id",
    "A claim is approved and paid out only once",
    "A rejected claim cannot be approved",
    "An unknown claim returns 404",
    "A claim for an unknown shipment returns 404"
   ]
  },
  {
   "feature": "Pickup bookings",
   "scenarios": [
    "Scheduling a pickup returns a pickup id and a SCHEDULED status",
    "A pickup in the past is rejected",
    "A scheduled pickup can be cancelled",
    "A collected pickup cannot be cancelled",
    "An unknown pickup returns 404"
   ]
  },
  {
   "feature": "Rate quotes",
   "scenarios": [
    "A domestic quote is priced per kilogram",
    "An international quote uses the international rate",
    "A quote without a weight is rejected",
    "Calls without an API key are rejected"
   ]
  },
  {
   "feature": "Returns",
   "scenarios": [
    "Requesting a return for a delivered shipment issues an RMA with a label",
    "A return cannot be requested before the shipment is delivered",
    "A return without a reason is rejected",
    "A return is fetched by its RMA number",
    "The warehouse receives a returned parcel only once",
    "A return for an unknown shipment returns 404",
    "An unknown RMA number returns 404"
   ]
  },
  {
   "feature": "Shipments",
   "scenarios": [
    "Creating a shipment returns a tracking number",
    "Creating a shipment without a recipient is rejected",
    "A shipment can be tracked by its number",
    "An unknown tracking number returns 404",
    "A created shipment can be marked in transit and then delivered",
    "A shipment cannot be delivered before it is in transit",
    "Tracking events are listed in order"
   ]
  }
 ],
 "logistics-selenium-java": [
  {
   "feature": "Account pages",
   "scenarios": [
    "The home link in the top bar leads to the login page",
    "The login form asks for an e-mail address and a password",
    "Forgot Your Password opens the password reset form",
    "The Register link opens the registration form",
    "Every registration field is required",
    "The e-mail field only accepts an e-mail address",
    "The BlazeDemo brand link returns to the search page"
   ]
  },
  {
   "feature": "Flight booking",
   "scenarios": [
    "Choosing a flight opens the purchase page with a reservation summary",
    "Purchase page offers the card types",
    "Completing the purchase form shows a confirmation",
    "Remember me can be ticked before purchase",
    "The demo accepts an empty purchase form"
   ]
  },
  {
   "feature": "Flight results and checkout details",
   "scenarios": [
    "The results headers name the searched cities and every route lists five flights",
    "The flights are operated by four airlines",
    "The purchase form pre-fills the card expiry and leaves Remember me unticked",
    "The purchase form hints every text field with a placeholder",
    "The confirmation JSON mirrors the confirmation table",
    "The brand link on the confirmation page returns to the search page"
   ]
  },
  {
   "feature": "Fares and the destination of the week",
   "scenarios": [
    "Every fare on the results page is a positive amount",
    "The cheapest flight on a route can be chosen",
    "The total cost is the price plus the fees and taxes",
    "The destination of the week opens the vacation page",
    "The brand link returns from the results to the search page"
   ]
  },
  {
   "feature": "Flight search",
   "scenarios": [
    "Home page lists departure and destination cities",
    "Searching a route shows the flights for that route",
    "Every flight shows number, airline, times and a price"
   ]
  }
 ],
 "mobile-playwright-dotnet": [
  {
   "feature": "Customer account on a phone",
   "scenarios": [
    "Registering a new account, logging out and logging back in",
    "Registration requires the mandatory fields and the privacy policy"
   ]
  },
  {
   "feature": "Comparing phones, currency and reviews on a phone",
   "scenarios": [
    "Adding a phone to the comparison shows a success message",
    "Two phones are compared side by side with their prices",
    "Switching the currency to Euro converts the price and the cart total",
    "A review needs a rating",
    "A review needs at least 25 characters"
   ]
  },
  {
   "feature": "Category listing on a phone",
   "scenarios": [
    "The category offers nine sort orders",
    "Sorting by price lists the dearest phone first",
    "Sorting by name from Z to A keeps the choice selected",
    "The page size can be 20, 25, 50, 75 or 100",
    "The listing reports how many products it shows",
    "The list and grid buttons are hidden on a phone",
    "The footer groups its links under four headings",
    "The footer leads to the About Us page"
   ]
  },
  {
   "feature": "Mobile navigation",
   "scenarios": [
    "The store opens in a phone viewport with a collapsed menu",
    "Opening the menu shows the categories",
    "Navigating to Phones & PDAs lists the phones"
   ]
  },
  {
   "feature": "Product and cart on a phone",
   "scenarios": [
    "Product page shows the name and price",
    "Adding the product shows a success message and updates the cart total",
    "Cart page shows the item and updates the total when the quantity changes",
    "Removing the item empties the cart"
   ]
  },
  {
   "feature": "Mobile search",
   "scenarios": [
    "Searching finds matching products",
    "Searching for an unknown term finds nothing"
   ]
  }
 ],
 "mobile-restassured-java": [
  {
   "feature": "Bills and data add-ons",
   "scenarios": [
    "The latest bill itemises the charges and is due in ten days",
    "An unknown subscriber has no bill",
    "A bill is paid in full once",
    "A part payment is refused",
    "An unknown bill cannot be paid",
    "The add-on catalogue lists three data packs",
    "Buying a data add-on activates it for 28 days",
    "An unknown add-on cannot be bought"
   ]
  },
  {
   "feature": "Roaming packs and number porting",
   "scenarios": [
    "Enabling a roaming pack activates it for its validity period",
    "An unknown roaming pack cannot be enabled",
    "Roaming cannot be enabled for an unknown subscriber",
    "A port-in request is accepted for processing",
    "A port request can be tracked through its steps",
    "A number already on the network cannot be ported in"
   ]
  },
  {
   "feature": "Subscribers and plans",
   "scenarios": [
    "A subscriber can be fetched by number",
    "An unknown number returns 404",
    "A malformed number is rejected",
    "The plan catalogue is listed",
    "A plan can be fetched by code",
    "An unknown plan returns 404",
    "Monthly usage stays within the plan allowance",
    "Calls without an API key are rejected"
   ]
  },
  {
   "feature": "Top-ups, plan changes and SIM activation",
   "scenarios": [
    "A top-up increases the balance",
    "A top-up of zero is rejected",
    "A plan change is scheduled for the next day",
    "Changing to an unknown plan fails",
    "A new SIM is activated once"
   ]
  }
 ],
 "mobile-selenium-java": [
  {
   "feature": "Customer account on a phone",
   "scenarios": [
    "Registering a new account, logging out and logging back in",
    "Registration requires the mandatory fields and the privacy policy"
   ]
  },
  {
   "feature": "Comparing phones, currency and reviews on a phone",
   "scenarios": [
    "Adding a phone to the comparison shows a success message",
    "Two phones are compared side by side with their prices",
    "Switching the currency to Euro converts the price and the cart total",
    "A review needs a rating",
    "A review needs at least 25 characters"
   ]
  },
  {
   "feature": "Category listing on a phone",
   "scenarios": [
    "The category offers nine sort orders",
    "Sorting by price lists the dearest phone first",
    "Sorting by name from Z to A keeps the choice selected",
    "The page size can be 20, 25, 50, 75 or 100",
    "The listing reports how many products it shows",
    "The list and grid buttons are hidden on a phone",
    "The footer groups its links under four headings",
    "The footer leads to the About Us page"
   ]
  },
  {
   "feature": "Mobile navigation",
   "scenarios": [
    "The store opens in a phone viewport with a collapsed menu",
    "Opening the menu shows the categories",
    "Navigating to Phones & PDAs lists the phones"
   ]
  },
  {
   "feature": "Product and cart on a phone",
   "scenarios": [
    "Product page shows the name and price",
    "Adding the product shows a success message and updates the cart total",
    "Cart page shows the item and updates the total when the quantity changes",
    "Removing the item empties the cart"
   ]
  },
  {
   "feature": "Mobile search",
   "scenarios": [
    "Searching finds matching products",
    "Searching for an unknown term finds nothing"
   ]
  }
 ],
 "reservation-playwright-dotnet": [
  {
   "feature": "Hotel administration",
   "scenarios": [
    "Admin login opens the rooms administration",
    "Admin login with a wrong password stays on the login page",
    "Creating a room adds it to the list",
    "Logging out returns to the front page"
   ]
  },
  {
   "feature": "Room booking",
   "scenarios": [
    "The booking page shows the room, the calendar and the price summary",
    "Reserving with guest details confirms the booking for the chosen dates",
    "Reserving without guest details shows validation errors",
    "Cancelling the reservation form returns to the calendar"
   ]
  },
  {
   "feature": "Contact form",
   "scenarios": [
    "Submitting the contact form thanks the sender",
    "Submitting an empty contact form shows validation errors"
   ]
  },
  {
   "feature": "Front page",
   "scenarios": [
    "The page is branded with the hotel name",
    "The navigation bar links to every section and the admin area",
    "Every room card shows its type, description, features and a nightly price in pounds",
    "The default availability search is a one-night stay from today",
    "Checking availability for the default dates keeps every room bookable",
    "The Admin link opens the admin login"
   ]
  },
  {
   "feature": "Hotel information and admin tools",
   "scenarios": [
    "The location section lists the hotel's contact details and directions",
    "The footer links to every section and the admin panel",
    "The front page shows the contact details set on the branding page",
    "The room form offers five room types",
    "The report calendar opens on the current month and moves a month at a time",
    "A message sent from the front page reaches the admin inbox"
   ]
  },
  {
   "feature": "Room listing",
   "scenarios": [
    "The home page lists rooms with a nightly price and a booking link",
    "The Book now link carries check-in and check-out dates"
   ]
  },
  {
   "feature": "Form validation",
   "scenarios": [
    "A contact phone number that is too short is rejected",
    "A contact phone number that is too long is rejected",
    "A contact subject that is too short is rejected",
    "A contact message that is too short is rejected",
    "A contact e-mail that is not an address is rejected",
    "A contact message without a name is rejected",
    "A guest first name that is too short is rejected",
    "A guest last name that is too short is rejected",
    "A guest phone number that is too short is rejected",
    "A guest e-mail that is not an address is rejected",
    "A reservation without an e-mail and phone number is rejected"
   ]
  }
 ],
 "reservation-restassured-java": [
  {
   "feature": "Authentication",
   "scenarios": [
    "Valid credentials return a token",
    "Wrong credentials are rejected with a reason"
   ]
  },
  {
   "feature": "Changing and cancelling bookings",
   "scenarios": [
    "A full update with a token replaces the booking",
    "A partial update changes only the given fields",
    "An update without a token is forbidden",
    "Deleting a booking with a token removes it",
    "Deleting a booking without a token is forbidden"
   ]
  },
  {
   "feature": "Booking lifecycle",
   "scenarios": [
    "Creating a booking returns an id and echoes the booking",
    "A created booking can be fetched by id",
    "Fetching an unknown booking returns 404",
    "The booking list includes a newly created booking",
    "Bookings can be filtered by last name",
    "Creating a booking without the required fields fails"
   ]
  },
  {
   "feature": "How bookings are stored and which requests are refused",
   "scenarios": [
    "A decimal price is stored as a whole number",
    "A price sent as text is stored as a number",
    "A check-in date written with slashes is stored with dashes",
    "A check-out timestamp is cut down to its date",
    "A field the API does not know is not stored",
    "A check-in that is not a date is accepted and stored unreadable",
    "A <change> of a booking that does not exist is not allowed",
    "A made-up token cannot change a booking",
    "A body that is not JSON is refused",
    "A check-in filter that is not a date is refused"
   ]
  },
  {
   "feature": "Booking search filters",
   "scenarios": [
    "Filtering by first name finds only that booking",
    "Filtering by first and last name together finds only that booking",
    "Filtering by a last name nobody has returns an empty list",
    "Filtering by check-in date includes bookings arriving after that date",
    "A deleted booking no longer appears in the name filter"
   ]
  },
  {
   "feature": "XML bookings and Basic authentication",
   "scenarios": [
    "A booking can be read as XML",
    "A booking can be created from an XML body",
    "A partial update with Basic authentication changes the booking",
    "Basic authentication with wrong credentials is forbidden",
    "Deleting with Basic authentication removes the booking",
    "A media type the API cannot produce is refused",
    "A booking created without additional needs leaves the field out"
   ]
  },
  {
   "feature": "API health",
   "scenarios": [
    "The health endpoint reports the service is up"
   ]
  }
 ],
 "reservation-selenium-java": [
  {
   "feature": "Hotel administration",
   "scenarios": [
    "Admin login opens the rooms administration",
    "Admin login with a wrong password stays on the login page",
    "Creating a room adds it to the list",
    "Logging out returns to the front page"
   ]
  },
  {
   "feature": "Room booking",
   "scenarios": [
    "The booking page shows the room, the calendar and the price summary",
    "Reserving with guest details confirms the booking for the chosen dates",
    "Reserving without guest details shows validation errors",
    "Cancelling the reservation form returns to the calendar"
   ]
  },
  {
   "feature": "Contact form",
   "scenarios": [
    "Submitting the contact form thanks the sender",
    "Submitting an empty contact form shows validation errors"
   ]
  },
  {
   "feature": "Front page",
   "scenarios": [
    "The page is branded with the hotel name",
    "The navigation bar links to every section and the admin area",
    "Every room card shows its type, description, features and a nightly price in pounds",
    "The default availability search is a one-night stay from today",
    "Checking availability for the default dates keeps every room bookable",
    "The Admin link opens the admin login"
   ]
  },
  {
   "feature": "Hotel information and admin tools",
   "scenarios": [
    "The location section lists the hotel's contact details and directions",
    "The footer links to every section and the admin panel",
    "The front page shows the contact details set on the branding page",
    "The room form offers five room types",
    "The report calendar opens on the current month and moves a month at a time",
    "A message sent from the front page reaches the admin inbox"
   ]
  },
  {
   "feature": "Room listing",
   "scenarios": [
    "The home page lists rooms with a nightly price and a booking link",
    "The Book now link carries check-in and check-out dates"
   ]
  },
  {
   "feature": "Form validation",
   "scenarios": [
    "A contact phone number that is too short is rejected",
    "A contact phone number that is too long is rejected",
    "A contact subject that is too short is rejected",
    "A contact message that is too short is rejected",
    "A contact e-mail that is not an address is rejected",
    "A contact message without a name is rejected",
    "A guest first name that is too short is rejected",
    "A guest last name that is too short is rejected",
    "A guest phone number that is too short is rejected",
    "A guest e-mail that is not an address is rejected",
    "A reservation without an e-mail and phone number is rejected"
   ]
  }
 ],
 "ai-assisted-selenium-java": [
  {
   "feature": "Hotel administration",
   "scenarios": [
    "Admin login opens the rooms administration",
    "Admin login with a wrong password stays on the login page",
    "Creating a room adds it to the list",
    "Logging out returns to the front page"
   ]
  },
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A Book now link whose locator no longer matches is healed and the booking opens",
    "Two broken contact-form locators are healed and the form still validates",
    "A healed locator is cached and reused instead of being healed again",
    "The heal report lists every locator healed so far in the run with a fix suggestion"
   ]
  },
  {
   "feature": "Room booking",
   "scenarios": [
    "The booking page shows the room, the calendar and the price summary",
    "Reserving with guest details confirms the booking for the chosen dates",
    "Reserving without guest details shows validation errors",
    "Cancelling the reservation form returns to the calendar"
   ]
  },
  {
   "feature": "Contact form",
   "scenarios": [
    "Submitting the contact form thanks the sender",
    "Submitting an empty contact form shows validation errors"
   ]
  },
  {
   "feature": "Heal confidence, review threshold and strict mode",
   "scenarios": [
    "A healed locator carries a confidence score and a label",
    "A replacement that matches exactly one element is rated high",
    "A replacement that matches several elements is never rated high",
    "The heal report shows the confidence of every heal and counts those needing review",
    "Raising the review threshold lists the heal under Needs review",
    "Strict mode refuses a heal below the threshold",
    "Strict mode uses a heal at or above the threshold",
    "The failure triage names the scenario, the error and the page"
   ]
  },
  {
   "feature": "Room listing",
   "scenarios": [
    "The home page lists rooms with a nightly price and a booking link",
    "The Book now link carries check-in and check-out dates"
   ]
  }
 ],
 "ai-assisted-playwright-dotnet": [
  {
   "feature": "Hotel administration",
   "scenarios": [
    "Admin login opens the rooms administration",
    "Admin login with a wrong password stays on the login page",
    "Creating a room adds it to the list",
    "Logging out returns to the front page"
   ]
  },
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A Book now link whose locator no longer matches is healed and the booking opens",
    "Two broken contact-form locators are healed or served from cache and the form still validates",
    "A healed locator is cached and reused instead of being healed again",
    "The heal report lists every selector healed so far in the run with a fix suggestion"
   ]
  },
  {
   "feature": "Room booking",
   "scenarios": [
    "The booking page shows the room, the calendar and the price summary",
    "Reserving with guest details confirms the booking for the chosen dates",
    "Reserving without guest details shows validation errors",
    "Cancelling the reservation form returns to the calendar"
   ]
  },
  {
   "feature": "Contact form",
   "scenarios": [
    "Submitting the contact form thanks the sender",
    "Submitting an empty contact form shows validation errors"
   ]
  },
  {
   "feature": "Heal confidence, review threshold and strict mode",
   "scenarios": [
    "A healed locator carries a confidence score and a label",
    "A replacement that matches exactly one element is rated high",
    "A replacement that matches several elements is never rated high",
    "The heal report shows the confidence of every heal and counts those needing review",
    "Raising the review threshold lists the heal under Needs review",
    "Strict mode refuses a heal below the threshold",
    "Strict mode uses a heal at or above the threshold",
    "The failure triage names the scenario, the error and the page"
   ]
  },
  {
   "feature": "Room listing",
   "scenarios": [
    "The home page lists rooms with a nightly price and a booking link",
    "The Book now link carries check-in and check-out dates"
   ]
  }
 ],
 "ai-assisted-restassured-java": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A booking id read through a legacy path is healed from the intent",
    "Two legacy guest-name paths are healed and the values still match what was sent",
    "A healed path is cached and reused instead of being healed again",
    "The heal report lists every path healed so far in the run with a fix suggestion"
   ]
  },
  {
   "feature": "Authentication",
   "scenarios": [
    "Valid credentials return a token",
    "Wrong credentials are rejected with a reason"
   ]
  },
  {
   "feature": "Changing and cancelling bookings",
   "scenarios": [
    "A full update with a token replaces the booking",
    "A partial update changes only the given fields",
    "An update without a token is forbidden",
    "Deleting a booking with a token removes it",
    "Deleting a booking without a token is forbidden"
   ]
  },
  {
   "feature": "Booking lifecycle",
   "scenarios": [
    "Creating a booking returns an id and echoes the booking",
    "A created booking can be fetched by id",
    "Fetching an unknown booking returns 404",
    "The booking list includes a newly created booking",
    "Bookings can be filtered by last name",
    "Creating a booking without the required fields fails"
   ]
  },
  {
   "feature": "Heal confidence, review threshold and strict mode",
   "scenarios": [
    "A healed path carries a confidence score and a label",
    "A path named by the whole intent is rated high",
    "A path found after dropping a word of the intent is rated medium",
    "A path found only through the broken path's last key is rated low",
    "The heal report shows the confidence of every heal and counts those needing review",
    "Raising the review threshold lists the heal under Needs review",
    "Strict mode refuses a heal below the threshold",
    "Strict mode uses a heal at or above the threshold",
    "The failure triage names the scenario, the error and the last response"
   ]
  },
  {
   "feature": "API health",
   "scenarios": [
    "The health endpoint reports the service is up"
   ]
  }
 ],
 "drug-management-selenium-java": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A search field whose locator no longer matches is healed and the filter still works",
    "Two broken locators on the add-drug form are healed and the drug is added",
    "A healed locator is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Stock and expiry alerts",
   "scenarios": [
    "Low stock and expiring drugs are listed with a badge count",
    "Dispensing a drug below its reorder level adds it to the low stock list"
   ]
  },
  {
   "feature": "Inventory totals, hints and housekeeping",
   "scenarios": [
    "The inventory summary totals the seeded stock",
    "Dispensing lowers the units and the stock value",
    "Adding a drug raises every total",
    "The dispense form hints the stock and whether a prescription is needed",
    "A fresh log says nothing has been dispensed",
    "Resetting the demo data restores the seeded stock",
    "A past expiry and a negative price are both rejected"
   ]
  },
  {
   "feature": "Dispensing",
   "scenarios": [
    "Dispensing an over-the-counter drug reduces its stock and is logged",
    "A prescription drug cannot be dispensed without a prescription number",
    "A prescription drug is dispensed with a prescription number",
    "Dispensing more than the available stock is refused",
    "Dispensing without a patient name is refused"
   ]
  },
  {
   "feature": "Inventory",
   "scenarios": [
    "The inventory lists the seeded drugs",
    "Searching by name filters the table",
    "Filtering by dosage form shows only that form",
    "The prescription-only filter hides over-the-counter drugs",
    "Low stock and expiring drugs are flagged in the table",
    "Adding a drug with valid details puts it in the inventory",
    "Adding a drug without a name or expiry is rejected",
    "A duplicate drug and strength is rejected"
   ]
  },
  {
   "feature": "Receiving stock and reorder suggestions",
   "scenarios": [
    "Receiving stock takes a drug off the low-stock list and is logged",
    "Receiving stock with a new expiry clears the expiring flag",
    "Receiving zero quantity is refused",
    "Reorder suggestions cover every low-stock drug"
   ]
  },
  {
   "feature": "Returns and searching the dispense log",
   "scenarios": [
    "A new log entry is marked Dispensed and can be returned",
    "Returning a dispense puts the units back in stock",
    "A returned entry is marked Returned and cannot be returned again",
    "Returning restores the inventory totals",
    "Returning a drug takes it back off the low stock list",
    "Only the chosen entry is returned",
    "Searching the log by patient shows only that patient's entries",
    "Searching the log by drug name finds who received it",
    "A log search with no match says so and keeps the totals"
   ]
  }
 ],
 "ott-selenium-java": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A search field whose locator no longer matches is healed and the filter still works",
    "Two broken locators are healed while saving a title and opening the plans",
    "A healed locator is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Browsing the catalogue",
   "scenarios": [
    "The catalogue lists every title, best rated first",
    "Searching by title or cast filters the catalogue",
    "Filtering by genre and type narrows the catalogue",
    "Sorting by newest puts the 2025 releases first",
    "A search with no matches shows an empty message",
    "Opening a title shows its details",
    "The kids profile only shows titles rated for all ages"
   ]
  },
  {
   "feature": "Plan comparison and title details",
   "scenarios": [
    "The plans compare price, screens, picture quality and downloads",
    "Only the current plan's button is disabled",
    "A movie's details show its year, genre, age rating, plan, cast and running time",
    "A series' details show the episode length and count",
    "Catalogue cards summarise type, genre, year, rating and age",
    "Sorting by title lists the catalogue from A to Z",
    "Moving the position slider shows the percentage before saving",
    "Resetting the demo restores the Basic plan and an empty My List"
   ]
  },
  {
   "feature": "Offline downloads",
   "scenarios": [
    "Downloads are not available on the Basic plan",
    "The Standard plan allows two downloads and refuses a third",
    "A download can be removed from the Downloads tab",
    "A Premium title cannot be downloaded on the Standard plan"
   ]
  },
  {
   "feature": "Subscription plans",
   "scenarios": [
    "A Premium title is locked on the Basic plan",
    "Upgrading to Premium unlocks Premium titles",
    "Choosing the Standard plan does not unlock Premium titles"
   ]
  },
  {
   "feature": "Rating titles",
   "scenarios": [
    "A title starts without a rating",
    "Rating a title confirms it and shows the rating",
    "The rating shows on the catalogue card",
    "Rating again replaces the earlier rating",
    "Clearing a rating returns the title to not rated",
    "The Rated tab starts empty",
    "The Rated tab lists rated titles, highest first, with the average",
    "Sorting by my rating puts the titles I rated first",
    "A locked Premium title cannot be rated",
    "Upgrading to Premium lets a Premium title be rated",
    "The kids profile only lists ratings of all-ages titles",
    "Resetting the demo clears every rating"
   ]
  },
  {
   "feature": "My List and playback",
   "scenarios": [
    "Adding a title to My List shows it there",
    "Removing a title from My List empties it",
    "Stopping playback saves the position to Continue watching",
    "Finishing a title removes it from Continue watching"
   ]
  }
 ],
 "drug-management-playwright-dotnet": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A search field whose locator no longer matches is healed or served from cache and the filter still works",
    "Two broken locators on the add-drug form are healed and the drug is added",
    "A healed locator is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Stock and expiry alerts",
   "scenarios": [
    "Low stock and expiring drugs are listed with a badge count",
    "Dispensing a drug below its reorder level adds it to the low stock list"
   ]
  },
  {
   "feature": "Inventory totals, hints and housekeeping",
   "scenarios": [
    "The inventory summary totals the seeded stock",
    "Dispensing lowers the units and the stock value",
    "Adding a drug raises every total",
    "The dispense form hints the stock and whether a prescription is needed",
    "A fresh log says nothing has been dispensed",
    "Resetting the demo data restores the seeded stock",
    "A past expiry and a negative price are both rejected"
   ]
  },
  {
   "feature": "Dispensing",
   "scenarios": [
    "Dispensing an over-the-counter drug reduces its stock and is logged",
    "A prescription drug cannot be dispensed without a prescription number",
    "A prescription drug is dispensed with a prescription number",
    "Dispensing more than the available stock is refused",
    "Dispensing without a patient name is refused"
   ]
  },
  {
   "feature": "Inventory",
   "scenarios": [
    "The inventory lists the seeded drugs",
    "Searching by name filters the table",
    "Filtering by dosage form shows only that form",
    "The prescription-only filter hides over-the-counter drugs",
    "Low stock and expiring drugs are flagged in the table",
    "Adding a drug with valid details puts it in the inventory",
    "Adding a drug without a name or expiry is rejected",
    "A duplicate drug and strength is rejected"
   ]
  },
  {
   "feature": "Receiving stock and reorder suggestions",
   "scenarios": [
    "Receiving stock takes a drug off the low-stock list and is logged",
    "Receiving stock with a new expiry clears the expiring flag",
    "Receiving zero quantity is refused",
    "Reorder suggestions cover every low-stock drug"
   ]
  },
  {
   "feature": "Returns and searching the dispense log",
   "scenarios": [
    "A new log entry is marked Dispensed and can be returned",
    "Returning a dispense puts the units back in stock",
    "A returned entry is marked Returned and cannot be returned again",
    "Returning restores the inventory totals",
    "Returning a drug takes it back off the low stock list",
    "Only the chosen entry is returned",
    "Searching the log by patient shows only that patient's entries",
    "Searching the log by drug name finds who received it",
    "A log search with no match says so and keeps the totals"
   ]
  }
 ],
 "ott-playwright-dotnet": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A search field whose locator no longer matches is healed or served from cache and the filter still works",
    "Two broken locators are healed while saving a title and opening the plans",
    "A healed locator is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Browsing the catalogue",
   "scenarios": [
    "The catalogue lists every title, best rated first",
    "Searching by title or cast filters the catalogue",
    "Filtering by genre and type narrows the catalogue",
    "Sorting by newest puts the 2025 releases first",
    "A search with no matches shows an empty message",
    "Opening a title shows its details",
    "The kids profile only shows titles rated for all ages"
   ]
  },
  {
   "feature": "Plan comparison and title details",
   "scenarios": [
    "The plans compare price, screens, picture quality and downloads",
    "Only the current plan's button is disabled",
    "A movie's details show its year, genre, age rating, plan, cast and running time",
    "A series' details show the episode length and count",
    "Catalogue cards summarise type, genre, year, rating and age",
    "Sorting by title lists the catalogue from A to Z",
    "Moving the position slider shows the percentage before saving",
    "Resetting the demo restores the Basic plan and an empty My List"
   ]
  },
  {
   "feature": "Offline downloads",
   "scenarios": [
    "Downloads are not available on the Basic plan",
    "The Standard plan allows two downloads and refuses a third",
    "A download can be removed from the Downloads tab",
    "A Premium title cannot be downloaded on the Standard plan"
   ]
  },
  {
   "feature": "Subscription plans",
   "scenarios": [
    "A Premium title is locked on the Basic plan",
    "Upgrading to Premium unlocks Premium titles",
    "Choosing the Standard plan does not unlock Premium titles"
   ]
  },
  {
   "feature": "Rating titles",
   "scenarios": [
    "A title starts without a rating",
    "Rating a title confirms it and shows the rating",
    "The rating shows on the catalogue card",
    "Rating again replaces the earlier rating",
    "Clearing a rating returns the title to not rated",
    "The Rated tab starts empty",
    "The Rated tab lists rated titles, highest first, with the average",
    "Sorting by my rating puts the titles I rated first",
    "A locked Premium title cannot be rated",
    "Upgrading to Premium lets a Premium title be rated",
    "The kids profile only lists ratings of all-ages titles",
    "Resetting the demo clears every rating"
   ]
  },
  {
   "feature": "My List and playback",
   "scenarios": [
    "Adding a title to My List shows it there",
    "Removing a title from My List empties it",
    "Stopping playback saves the position to Continue watching",
    "Finishing a title removes it from Continue watching"
   ]
  }
 ],
 "drug-management-restassured-java": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A brand name read through a legacy path is healed from the intent",
    "Two legacy metadata paths are healed and the values still make sense",
    "A healed path is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Approved drug applications (openFDA Drugs@FDA)",
   "scenarios": [
    "An application can be fetched by its number",
    "Searching by brand name finds the application",
    "Every product carries a dosage form, a route and a marketing status",
    "The submission history starts with an approved original application",
    "Applications can be counted by marketing status",
    "Tablets are the most common dosage form",
    "Searching by active ingredient returns applications with that ingredient",
    "Limit and skip page through a sponsor's applications",
    "A limit above 1000 is refused",
    "A skip above 25000 is refused",
    "An unknown application number returns 404"
   ]
  },
  {
   "feature": "Adverse event reports (openFDA)",
   "scenarios": [
    "Reports for a drug name that drug and carry reactions",
    "Serious reports can be filtered",
    "Reports can be counted by reaction, most frequent first",
    "An unknown drug has no reports"
   ]
  },
  {
   "feature": "Drug labels (openFDA)",
   "scenarios": [
    "Searching labels by brand name returns matching labels",
    "The paging metadata describes the result window",
    "A label carries the regulatory sections a pharmacist needs",
    "Searching labels by generic name works as well",
    "An unknown brand returns a 404 with a NOT_FOUND error",
    "Labels can be counted by route of administration",
    "The label endpoint answers within ten seconds"
   ]
  },
  {
   "feature": "NDC directory (openFDA)",
   "scenarios": [
    "Products in the NDC directory carry well-formed codes, a dosage form and a route",
    "A product can be looked up by its exact product NDC",
    "Searching the NDC directory by generic name returns that ingredient",
    "An unknown product NDC returns 404"
   ]
  },
  {
   "feature": "Drug recalls",
   "scenarios": [
    "Class I recalls are all Class I and carry a recall number",
    "Recalls can be counted by classification",
    "Recalls can be counted by status",
    "Recalls reported in a date window fall inside it",
    "Classification and status filters combine",
    "The newest recalls come first when sorted by report date",
    "A recall can be fetched by its recall number",
    "A recalling firm with no recalls returns 404"
   ]
  }
 ],
 "ott-restassured-java": [
  {
   "feature": "AI-assisted execution",
   "scenarios": [
    "A show name read through a legacy path is healed from the intent",
    "Two nested legacy paths are healed and the values still match the show",
    "A healed path is cached and reused instead of being healed again"
   ]
  },
  {
   "feature": "Cast and people (TVMaze)",
   "scenarios": [
    "The cast of a show lists its lead actors with their characters",
    "People search finds an actor with their birthday",
    "An actor's cast credits link to the shows they appeared in",
    "The cast of an unknown show returns 404"
   ]
  },
  {
   "feature": "Episodes, seasons and schedule (TVMaze)",
   "scenarios": [
    "A series lists all its episodes in order",
    "A series lists its seasons",
    "Episodes of an unknown show return 404",
    "Today's schedule lists broadcasts with their shows"
   ]
  },
  {
   "feature": "Show index, people, seasons and the dated guide (TVMaze)",
   "scenarios": [
    "The show index lists shows in id order",
    "A page past the end of the index returns 404",
    "A person can be fetched by id",
    "An unknown person returns 404",
    "Crew credits name the role and the show",
    "A season lists its own episodes",
    "Episodes of an unknown season return 404",
    "An episode can be fetched by id with its show embedded",
    "An unknown episode returns 404",
    "Episodes can be found by the date they aired",
    "A badly formed air date is rejected",
    "The guide for a past date lists only that day's broadcasts",
    "The update feed maps show ids to timestamps"
   ]
  },
  {
   "feature": "Show lookups and extra show data",
   "scenarios": [
    "A show can be looked up by its IMDb id",
    "A show can be looked up by its TheTVDB id",
    "An unknown IMDb id returns 404",
    "Alternative titles name the country they are used in",
    "The crew names the show's creators",
    "Every show image has an original resolution",
    "An episode can be fetched by season and number",
    "Episodes and cast can be embedded in the show itself"
   ]
  },
  {
   "feature": "Show catalogue (TVMaze)",
   "scenarios": [
    "Searching shows returns the best match first, ordered by score",
    "The best-match lookup returns the show's core fields",
    "A show can be fetched by id with genres and rating",
    "An unknown show id returns 404",
    "A search with no matches returns an empty list",
    "The show endpoint answers within ten seconds"
   ]
  }
 ]
};
