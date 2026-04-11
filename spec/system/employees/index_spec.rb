require 'rails_helper'

RSpec.describe 'Employees Index', type: :system do
  # Create test employees
  let!(:employee) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }
  let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }
  let!(:employee3) { create(:employee, full_name: 'Bob Johnson', job_title: 'Software Engineer', country: 'USA', salary: 65000.00) }

  before do
    visit employees_path
  end

  it 'displays the employee dashboard with loading state and employee details', js: true do
    # Expect to see either 'Loading' state or 'Employees' header
    expect(page).to have_css('.employee-table', wait: 5)

    # Wait for the employees to be loaded and displayed
    within('.employee-table') do
      expect(page).to have_content('John Doe')
      expect(page).to have_content('Software Engineer')
      expect(page).to have_content('USA')

      expect(page).to have_content('Jane Smith')
      expect(page).to have_content('Product Manager')
      expect(page).to have_content('Canada')

      expect(page).to have_content('Bob Johnson')
      expect(page).to have_content('Software Engineer')
      expect(page).to have_content('USA')
    end
  end

  describe "New Link" do
    it "displays the add employee link with the correct path" do
      # Verify the link exists in the table
      new_link = find("a[href='/employees/new']")
      expect(new_link.text).to eq("Add New")
    end
  end

  describe "Edit Link" do
    it "displays the edit link with the correct path" do
      # Verify the link exists in the table
      edit_link = find("a[href='/employees/#{employee.id}/edit']")
      expect(edit_link.text).to eq("Edit")
    end

    it "redirects to the edit page when clicked" do
      within("tr", text: "John Doe") do
        click_on "Edit"
      end
      expect(page).to have_current_path(edit_employee_path(employee))
    end
  end

  describe "Delete Link" do
    it "has a delete button inside a form with the hidden delete method" do
      # We look for the button inside the form that points to the employee path
      within("form[action='/employees/#{employee.id}']") do
        expect(page).to have_selector("input[name='_method'][value='delete']", visible: false)
        expect(page).to have_button("Delete")
      end
    end
  end

  describe "Show Link" do
    it "displays the show link with the correct path" do
      # Verify the link exists in the table
      show_link = find("a[href='/employees/#{employee.id}']")
      expect(show_link.text).to eq("John Doe")
    end

    it 'redirects to the show page when clicked' do
      within("tr", text: "John Doe") do
        click_on "John Doe"
      end
      expect(page).to have_current_path(employee_path(employee))
    end
  end

  describe "Insight Link" do
    it "displays the salary insights link with the correct path" do
      # Verify the link exists in the table
      salary_insights_link = find("a[href='/salary_insights']")
      expect(salary_insights_link.text).to eq("Insights")
    end
  end
end
