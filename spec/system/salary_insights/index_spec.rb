require 'rails_helper'

RSpec.describe 'SalaryInsights Index', type: :system do
  let!(:employee1) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'India', salary: 75000.00) }
  let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }
  let!(:employee3) { create(:employee, full_name: 'Jane Smith 2', job_title: 'Product Manager', country: 'Canada', salary: 185000.00) }

  before do
    visit salary_insights_path
  end

  it 'displays the salary insights dashboard with loading state and insights details', js: true do
    # Expect to see either 'Loading' state or 'Salary Insights' header
    expect(page).to have_css('.salary-insights-container', wait: 5)
  end

  it 'displays the salary insights dashboard with loading state and insights details', js: true do
    expect(page).to have_css('.salary-insights-container', wait: 5)

    # Wait for the insights to be loaded and displayed
    within('.salary-insights-container') do
      # Check for Canada stats
      expect(page).to have_content('Salary Insights')
      expect(page).to have_content('Canada')
      expect(page).to have_content('Average')
      expect(page).to have_content('1,35,000')
      expect(page).to have_content('Range (Min - Max)')
      expect(page).to have_content('₹85,000 - ₹1,85,000')
    end
  end
end
