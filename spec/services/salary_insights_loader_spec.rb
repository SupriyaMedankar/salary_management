require 'rails_helper'

RSpec.describe SalaryInsightsLoader, type: :service do
  let!(:employee1) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }
  let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }
  let!(:employee3) { create(:employee, full_name: 'Jane Smith 2', job_title: 'Product Manager', country: 'Canada', salary: 185000.00) }

  describe '.load_all' do
    it 'returns a hash with all salary insights' do
      insights = SalaryInsightsLoader.load_all

      expect(insights).to be_a(Hash)
      expect(insights.keys).to eq([ :salary_stat_by_country, :job_insights ])
    end

    it 'includes salary_stat_by_country data' do
      insights = SalaryInsightsLoader.load_all

      salary_stats = insights[:salary_stat_by_country]
      canada_stats = salary_stats.find { |s| s.country == "Canada" }

      expect(canada_stats.min_salary).to eq(85000.00)
      expect(canada_stats.max_salary).to eq(185000.00)
      expect(canada_stats.avg_salary.to_f).to eq(135000.0)
      expect(canada_stats.total_count).to eq(2)
    end

    it 'includes job_insights data' do
      insights = SalaryInsightsLoader.load_all

      job_insights = insights[:job_insights]
      canada_job = job_insights.find { |j| j.country == "Canada" && j.job_title == "Product Manager" }

      expect(canada_job.avg_salary.to_f).to eq(135000.0)
    end
  end

  describe '#load' do
    it 'returns a hash with all salary insights' do
      loader = SalaryInsightsLoader.new
      insights = loader.load

      expect(insights).to be_a(Hash)
      expect(insights.keys).to eq([ :salary_stat_by_country, :job_insights ])
    end
  end
end
