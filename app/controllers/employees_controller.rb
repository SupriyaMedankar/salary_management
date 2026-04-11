class EmployeesController < ApplicationController
  def index
    @employees = Employee.order(created_at: :desc).paginate(page: params[:page], per_page: 50)

    @pagination_data = {
      current_page: @employees.current_page,
      total_pages: @employees.total_pages,
      total_entries: @employees.total_entries
    }

    respond_to do |format|
      format.html # Initial page load
      format.json { render json: { employees: @employees,
                                   current_page: @employees.current_page,
                                   total_pages: @employees.total_pages
                                 } }
    end
  end

  def new
    @employee = Employee.new

    @props = {
      employee: @employee,
      options: {
        countries: Employee::COUNTRIES,
        jobTitles: Employee::JOB_TITLES
      }
    }
  end
end
