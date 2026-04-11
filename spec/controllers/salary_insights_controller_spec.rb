require 'rails_helper'

RSpec.describe "SalaryInsights", type: :request do
  let!(:employee1) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }
  let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }
  let!(:employee3) { create(:employee, full_name: 'Jane Smith 2', job_title: 'Product Manager', country: 'Canada', salary: 185000.00) }

  describe "GET /index" do
    it "assigns salary_stat_by_country" do
      get salary_insights_path

      canada_stats = assigns(:salary_stat_by_country).find { |s| s.country == "Canada" }

      expect(canada_stats.min_salary).to eq(85000.00)
      expect(canada_stats.max_salary).to eq(185000.00)
      expect(canada_stats.avg_salary.to_f).to eq(135000.0)
      expect(canada_stats.total_count).to eq(2)
      expect(canada_stats.salary_spread).to eq(117.65) # (185000 - 85000) / 85000 * 100
    end

    it "assigns @job_insights with correct aggregations" do
      # Find the India stats in the assigned variable
      get salary_insights_path

      canada_stats = assigns(:job_insights).find { |s| s.country == "Canada" }
      expect(canada_stats.job_title).to eq('Product Manager')
      expect(canada_stats.avg_salary.to_f).to eq(135000.0)
    end
  end
end
