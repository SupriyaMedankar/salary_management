require 'rails_helper'

RSpec.describe 'Employees Show', type: :system do
  # Create test employees
  let!(:employee) { create(:employee) }

  it 'displays the employee details with loading state and employee details', js: true do
    visit employee_path(employee)

    # Expect to see either 'Loading' state or 'Employees' header
    expect(page).to have_css('.employee-card', wait: 5)

    # Wait for the employees to be loaded and displayed
    within('.employee-card') do
      expect(page).to have_content(employee.full_name)
      expect(page).to have_content(employee.job_title)
      expect(page).to have_content(employee.country)
    end
  end
end
