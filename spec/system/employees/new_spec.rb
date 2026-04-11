require 'rails_helper'

RSpec.describe "Employee Creation", type: :system, js: true do
  it "allows a user to hire a new employee" do
    visit new_employee_path

    # Verify redirection and database persistence
    expect(page).to have_content("Full Name")
    expect(page).to have_content("Employee ID")
    expect(page).to have_content("Salary")
    expect(page).to have_content("Country")
    expect(page).to have_content("Job Title")

    expect(page).to have_content("Add Employee")
    expect(page).to have_content("Cancel")
  end

  it 'has click functionality for the cancel button' do
    visit new_employee_path

    # Click the cancel button
    click_link "Cancel"

    # Expect to be redirected back to the employees index page
    expect(current_path).to eq(employees_path)
  end

  it 'has click functionality for the add new employee button' do
    visit new_employee_path

    fill_in "full_name",	with: "Jhon Doe"
    fill_in "emp_id", with: "EMP2021"
    fill_in "Salary",	with: "100000"
    select "Software Engineer", from: "employee[job_title]"
    select "USA", from: "employee[country]"

    # Click the cancel button
    click_on "Add Employee"

     # Verify redirection and database persistence
    expect(page).to have_current_path(employees_path)
    expect(page).to have_content("Jhon Doe")
    expect(page).to have_content("Software Engineer")

    # Verify DB directly
    expect(Employee.last.full_name).to eq("Jhon Doe")
  end
end
