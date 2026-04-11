# app/queries/salary_insight_query.rb
class SalaryInsightsQuery
  def self.by_country
    Employee.group(:country)
            .select(
              "country",
              "MIN(salary) as min_salary",
              "MAX(salary) as max_salary",
              "AVG(salary) as avg_salary",
              "COUNT(*) as total_count",
              "ROUND((((MAX(salary) - MIN(salary)) / MIN(salary)) * 100), 2) as salary_spread"
            )
            .order("AVG(salary) DESC")
  end
end
