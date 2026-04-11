FIRST_NAMES_FILE = Rails.root.join("db", "data", "first_name.txt")
LAST_NAMES_FILE = Rails.root.join("db", "data", "last_name.txt")
EMPLOYEE_COUNT = 10_000

puts "Seeding #{EMPLOYEE_COUNT} employees..."

start_time = Process.clock_gettime(Process::CLOCK_MONOTONIC)

first_names = File.readlines(FIRST_NAMES_FILE, chomp: true).reject(&:blank?)
last_names = File.readlines(LAST_NAMES_FILE, chomp: true).reject(&:blank?)

raise "Missing first name data at #{FIRST_NAMES_FILE}" if first_names.empty?
raise "Missing last name data at #{LAST_NAMES_FILE}" if last_names.empty?

employees = []

Employee.transaction do
  Employee.delete_all

  (1..10_000).each_slice(1000) do |batch|
    data = batch.map do |i|
      {
        emp_id: "EMP#{SecureRandom.hex(4).upcase}",
        full_name: "#{first_names.sample} #{last_names.sample}",
        job_title: Employee::JOB_TITLES.sample,
        country: Employee::COUNTRIES.sample,
        salary: (rand(45_000..150_000) + rand).round(2),
        created_at: Time.current,
        updated_at: Time.current
      }
    end

    Employee.insert_all(data)
  end
end

elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start_time
puts "Seeded #{Employee.count} employees in #{elapsed.round(2)} seconds."
