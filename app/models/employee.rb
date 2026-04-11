class Employee < ApplicationRecord
  validates :emp_id, :full_name, :salary, presence: true
end
