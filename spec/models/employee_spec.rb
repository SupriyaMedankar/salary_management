require 'rails_helper'

RSpec.describe Employee, type: :model do
  subject {
    Employee.new(
      emp_id: "EMP123",
      full_name: "Jane Doe",
      salary: 50000,
      job_title: Employee::JOB_TITLES.first,
      country: Employee::COUNTRIES.first
    )
  }

  describe 'validations' do
    context 'presence validations' do
      it { should validate_presence_of(:emp_id) }
      it { should validate_presence_of(:full_name) }
      it { should validate_presence_of(:salary) }
    end

    context 'inclusion validations' do
      it { should validate_inclusion_of(:country).in_array(Employee::COUNTRIES) }
      it { should validate_inclusion_of(:job_title).in_array(Employee::JOB_TITLES) }

      it { should_not allow_value("Invalid Country").for(:country) }
      it { should_not allow_value("Invalid Job Title").for(:job_title) }
    end

    context "numericality validations" do
      it { should validate_numericality_of(:salary).is_greater_than_or_equal_to(10000) }
      it { should_not allow_value(9999).for(:salary) }
    end
  end
end
