class SalaryInsightsController < ApplicationController
  def index
    insights = SalaryInsightsLoader.load_all
    @salary_stat_by_country = insights[:salary_stat_by_country]
    @job_insights = insights[:job_insights]
  end
end
