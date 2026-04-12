class SalaryInsightsController < ApplicationController
  def index
    @insights = SalaryInsightsLoader.load_all
  end
end
