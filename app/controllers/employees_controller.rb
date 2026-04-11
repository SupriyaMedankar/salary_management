class EmployeesController < ApplicationController
  before_action :set_employee, only: %i[ edit update destroy show ]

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

  def create
    @employee = Employee.new(employee_params)
    @employee.save
    if @employee.persisted?
      redirect_to employees_path, notice: "Employee was successfully created.", status: :see_other
    else
      @props = {
        employee: @employee,
        options: {
          countries: Employee::COUNTRIES,
          jobTitles: Employee::JOB_TITLES
        }
      }
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    @props = {
      employee: @employee,
      options: {
        countries: Employee::COUNTRIES,
        jobTitles: Employee::JOB_TITLES
      }
    }
  end

  def update
    if @employee.update(employee_params)
      redirect_to employees_path, notice: "Employee was successfully updated.", status: :see_other
    else
      @props = {
        employee: @employee,
        options: {
          countries: Employee::COUNTRIES,
          jobTitles: Employee::JOB_TITLES
        }
      }

      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    if @employee.destroy
      redirect_to employees_path, notice: "Employee was successfully deleted.", status: :see_other
    else
      redirect_to employees_path, notice: "Fail to destory"
    end
  end

  def show; end

  private

  def employee_params
    params.require(:employee).permit(:emp_id, :full_name, :salary, :job_title, :country)
  end

  def set_employee
    @employee = Employee.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    redirect_to employees_path, alert: "Employee not found."
  end
end
