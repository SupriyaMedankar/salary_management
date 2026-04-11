FactoryBot.define do
  factory :employee do
    sequence(:emp_id) { |n| "EMP#{n}" }
    sequence(:full_name) { |n| "Employee #{n}" }
    job_title { "Software Engineer" }
    country { "USA" }
    salary { 10000.00 }
  end
end
