require 'rails_helper'

RSpec.describe SalaryInsightsQuery, type: :query do
  let!(:employee1) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }
  let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }
  let!(:employee3) { create(:employee, full_name: 'Bob Johnson', job_title: 'Software Engineer', country: 'USA', salary: 65000.00) }

  describe ".by_country" do
    it "returns salary insights grouped by country" do
      insights = SalaryInsightsQuery.by_country

      expect(insights.size).to eq ({ "Canada" => 1, "USA" => 2 })

      canada_insight = insights.find { |i| i.country == "Canada" }
      expect(canada_insight.min_salary).to eq(85000.00)
      expect(canada_insight.max_salary).to eq(85000.00)
      expect(canada_insight.avg_salary).to eq(85000.00)
      expect(canada_insight.total_count).to eq(1)
      expect(canada_insight.salary_spread).to eq(0.0)

      us_insight = insights.find { |i| i.country == "USA" }
      expect(us_insight.min_salary).to eq(65000.00)
      expect(us_insight.max_salary).to eq(75000.00)
      expect(us_insight.avg_salary).to eq(70000.00)
      expect(us_insight.total_count).to eq(2)
      expect(us_insight.salary_spread).to eq(15.38)
    end
  end

  describe ".by_job_title_and_country" do
    it "returns average salary insights grouped by job title and country" do
      insights = SalaryInsightsQuery.by_job_title_and_country

      expect(insights.size).to eq ({ [ "Canada", "Product Manager" ] => 1, [ "USA", "Software Engineer" ] => 2 })

      software_engineer_us = insights.find { |i| i.country == "USA" && i.job_title == "Software Engineer" }
      expect(software_engineer_us.avg_salary).to eq(70000.00)

      product_manager_canada = insights.find { |i| i.country == "Canada" && i.job_title == "Product Manager" }
      expect(product_manager_canada.avg_salary).to eq(85000.00)
    end
  end
end
