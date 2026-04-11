require 'rails_helper'

RSpec.describe "Editing Employees", type: :system, js: true do
  let!(:employee) { create(:employee) }

  before do
    visit edit_employee_path(employee)
  end

  it "successfully updates an employee's details" do
    expect(page).to have_content("Edit Employee")
    expect(page).to have_content("Full Name")
    expect(page).to have_content("Employee ID")
    expect(page).to have_content("Job Title")
    expect(page).to have_content("Country")
    expect(page).to have_content("Salary")
    expect(page).to have_content("Update Employee")
  end

  it 'has click functionality for update employee button' do
    # Click the update employee button
    click_on "Update Employee"

    # Expect to be redirected back to the employees index page
    expect(current_path).to eq(employees_path)
  end
end
