class SalaryInsightsController < ApplicationController
  def index
    @salary_stat_by_country = SalaryInsightsQuery.by_country

    @job_insights = SalaryInsightsQuery.by_job_title_and_country
  end
end
