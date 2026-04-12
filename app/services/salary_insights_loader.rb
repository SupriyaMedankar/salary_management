# app/services/salary_insights_loader.rb
class SalaryInsightsLoader
  QUERIES = {
    salary_stat_by_country: :by_country,
    job_insights: :by_job_title_and_country,
  }.freeze

  def self.load_all
    new.load
  end

  def load
    QUERIES.each_with_object({}) do |(key, method), hash|
      hash[key] = SalaryInsightsQuery.send(method)
    end
  end
end
