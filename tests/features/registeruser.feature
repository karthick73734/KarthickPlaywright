Feature: This feature file is to validate the register user functionality

Scenario: Validate register user
Given the user hits the url
Then the home page is displayed
When the user clicks on " Signup / Login" button
Then the user verifies the text "New User Signup!" is visible
When the user enters the username and password
And the user clicks on Signup button
Then the user verifies the text "Enter Account Information" is visible

And closes the browser