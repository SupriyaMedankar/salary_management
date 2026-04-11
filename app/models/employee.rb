class Employee < ApplicationRecord
  COUNTRIES = %w[ USA India Canada ]
  JOB_TITLES = [ "Software Engineer", "Product Manager", "Designer" ]

  validates :emp_id, :full_name, :salary, presence: true

  validates :country, inclusion: { in: COUNTRIES }
  validates :job_title, inclusion: { in: JOB_TITLES }
  validates :salary, numericality: { greater_than_or_equal_to: 10000 }
end
