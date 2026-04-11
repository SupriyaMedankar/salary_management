require 'rails_helper'

RSpec.describe Employee, type: :model do
  describe 'validations' do
    context 'presence validations' do
      it { should validate_presence_of(:emp_id) }
      it { should validate_presence_of(:full_name) }
      it { should validate_presence_of(:salary) }
    end
  end
end
