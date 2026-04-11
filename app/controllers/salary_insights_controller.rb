class SalaryInsightsController < ApplicationController
  def index
    @salary_stat_by_country = SalaryInsightsQuery.by_country

    @job_insights =
      Employee.group(:country, :job_title)
        .select("country", "job_title", "AVG(salary) as avg_salary")
        .order("country ASC, AVG(salary) DESC")
  end
end