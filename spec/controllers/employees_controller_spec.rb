require 'rails_helper'

RSpec.describe "Employees", type: :request do
  describe "GET /index" do
    it "returns a successful response" do
      get employees_path
      expect(response).to have_http_status(:success)
    end

    context 'when there are employees' do
      let!(:employee1) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }
      let!(:employee2) { create(:employee, full_name: 'Jane Smith', job_title: 'Product Manager', country: 'Canada', salary: 85000.00) }

      it 'returns all employees' do
        get employees_path
        expect(response).to have_http_status(:ok)
        expect(assigns(:employees).length).to eq(2)
      end

      it 'returns employees with correct attributes' do
        get employees_path
        expect(response).to have_http_status(:ok)
        assigned_employee = assigns(:employees).first

        expect(assigned_employee.attributes).to have_key('id')
        expect(assigned_employee.attributes).to have_key('full_name')
        expect(assigned_employee.attributes).to have_key('job_title')
        expect(assigned_employee.attributes).to have_key('country')
        expect(assigned_employee.attributes).to have_key('salary')
        expect(assigned_employee.attributes).to have_key('created_at')
        expect(assigned_employee.attributes).to have_key('updated_at')
      end

      it 'returns employees in the correct format' do
        get employees_path
        expect(response).to have_http_status(:ok)

        assigned_employee = assigns(:employees).find { |e| e.full_name == 'John Doe' }

        expect(assigned_employee['job_title']).to eq('Software Engineer')
        expect(assigned_employee['country']).to eq('USA')
        expect(assigned_employee['salary'].to_f).to eq(75000.00)
      end

      context 'pagination' do
        before do
          # Create additional employees to trigger pagination
          create_list(:employee, 51)
        end

        it 'paginates employees correctly' do
          get employees_path, params: { page: 1 }
          expect(response).to have_http_status(:ok)
          expect(assigns(:employees).length).to eq(50) # First page should have 50 employees

          get employees_path, params: { page: 2 }
          expect(response).to have_http_status(:ok)
          expect(assigns(:employees).length).to eq(3) # Second page should have remaining employees
        end
      end
    end
  end

  describe "GET /new" do
    it "assigns a new employee" do
      get new_employee_path
      expect(assigns(:employee)).to be_a_new(Employee)
    end

    it "assigns options for countries and job titles" do
      get new_employee_path
      expect(assigns(:props)).to have_key(:options)
      expect(assigns(:props)[:options]).to have_key(:countries)
      expect(assigns(:props)[:options]).to have_key(:jobTitles)
    end
  end

  describe "POST /create" do
    describe "with valid params" do
      it "creates a new Employee" do
        expect {
          post employees_path, params: { employee: { emp_id: "EMP2021", full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00 } }
        }.to change(Employee, :count).by(1)
      end
    end

    describe "with invalid params" do
      it "does not create a new Employee" do
        expect {
          post employees_path, params: { employee: { emp_id: "", full_name: '', job_title: 'Software Engineer', country: 'USA', salary: 75000.00 } }
        }.to change(Employee, :count).by(0)
      end

      it "renders the new template" do
        post employees_path, params: { employee: { emp_id: "", full_name: '', job_title: 'Software Engineer', country: 'USA', salary: 75000.00 } }
        expect(response).to render_template(:new)
      end

      it "assigns the props to @props" do
        post employees_path, params: { employee: { emp_id: "", full_name: '', job_title: 'Software Engineer', country: 'USA', salary: 75000.00 } }
        expect(assigns(:props)).to be_a(Hash)
      end
    end
  end

  describe "GET /edit" do
     context 'when employee exist' do
      let!(:employee) { create(:employee, full_name: 'John Doe', job_title: 'Software Engineer', country: 'USA', salary: 75000.00) }

      it "assigns the requested employee to @employee" do
        get edit_employee_path(employee)
        expect(assigns(:employee)).to eq(employee)
      end

      it "assigns options for countries and job titles" do
        get edit_employee_path(employee)
        expect(assigns(:props)).to have_key(:options)
        expect(assigns(:props)[:options]).to have_key(:countries)
        expect(assigns(:props)[:options]).to have_key(:jobTitles)
      end
    end

    context "when employee does not exist" do
      it 'redirects to employees path with alert' do
        get edit_employee_path(999)
        expect(flash[:alert]).to eq("Employee not found.")
      end
    end
  end

  describe "PATCH /update" do
    let!(:employee) { create(:employee) }

    context 'when employee exist' do
      it "updates the employee" do
        patch employee_path(employee), params: { employee: { full_name: 'John Updated' } }
        expect(employee.reload.full_name).to eq('John Updated')
      end
    end

    context "when update fails" do
      it "renders edit template when update fails" do
        patch employee_path(employee), params: { employee: { emp_id: "" } }
        expect(response).to render_template(:edit)
      end
    end


    context "when employee does not exist" do
      it 'redirects to employees path with alert' do
        patch employee_path(999), params: { employee: { full_name: 'John Updated' } }
        expect(flash[:alert]).to eq("Employee not found.")
      end
    end
  end

  describe "DELETE /destroy" do
    context "when employee present" do
      let!(:employee) { create(:employee) }

      it "removes the employee from the database" do
        expect {
          delete employee_path(employee), params: { id: employee.id }
        }.to change(Employee, :count).by(-1)
      end

      it "returns redirects_to employees_path" do
        delete employee_path(employee), params: { id: employee.id }
        expect(response).to redirect_to(employees_path)
      end
    end

    context "when employee does not exist" do
      it 'redirects to employees path with alert' do
        delete employee_path(999), params: { id: 999 }
        expect(flash[:alert]).to eq("Employee not found.")
      end
    end

    context "when fails" do
      let!(:employee) { create(:employee) }

      it "redirects to the employees index" do
        allow_any_instance_of(Employee).to receive(:destroy).and_return(false)

        delete employee_path(employee), params: { id: employee.id }
        expect(response).to redirect_to(employees_path)
      end
    end
  end

  describe "GET /show" do
    context "when employee present" do
      let!(:employee) { create(:employee) }

      it "assigns the requested employee to @employee" do
        get employee_path(employee)
        expect(assigns(:employee)).to eq(employee)
      end
    end

    context "when employees not found" do
      it "redirects to employees path with alert" do
        get employee_path(999)
        expect(flash[:alert]).to eq("Employee not found.")
      end
    end
  end
end
