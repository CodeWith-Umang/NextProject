import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Income } from '../income/entities/income.entity';
import { Expense } from '../expense/entities/expense.entity';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class DashboardService {
    constructor(
        @InjectRepository(Income)
        private incomeRepo: Repository<Income>,
        @InjectRepository(Expense)
        private expenseRepo: Repository<Expense>,
        @InjectRepository(Category)
        private categoryRepo: Repository<Category>,
    ) { }

    async getStats(userId: number, year: number) {
        const startOfYear = new Date(year, 0, 1);
        const endOfYear = new Date(year, 11, 31, 23, 59, 59);

        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

        // 1. Overview Totals
        const totalIncome = await this.incomeRepo
            .createQueryBuilder('income')
            .where('income.userId = :userId', { userId })
            .select('SUM(income.amount)', 'sum')
            .getRawOne();

        const totalExpense = await this.expenseRepo
            .createQueryBuilder('expense')
            .where('expense.userId = :userId', { userId })
            .select('SUM(expense.amount)', 'sum')
            .getRawOne();

        const thisMonthExpense = await this.expenseRepo
            .createQueryBuilder('expense')
            .where('expense.userId = :userId AND expense.expenseDate BETWEEN :start AND :end', {
                userId,
                start: startOfMonth,
                end: endOfMonth,
            })
            .select('SUM(expense.amount)', 'sum')
            .getRawOne();

        // 2. Monthly Trend (Income vs Expense)
        const monthlyIncome = await this.incomeRepo.query(
            `SELECT MONTH(IncomeDate) as month, SUM(Amount) as total 
       FROM incomes 
       WHERE UserID = ? AND IncomeDate BETWEEN ? AND ?
       GROUP BY MONTH(IncomeDate)`,
            [userId, startOfYear, endOfYear],
        );

        const monthlyExpense = await this.expenseRepo.query(
            `SELECT MONTH(ExpenseDate) as month, SUM(Amount) as total 
       FROM expenses 
       WHERE UserID = ? AND ExpenseDate BETWEEN ? AND ?
       GROUP BY MONTH(ExpenseDate)`,
            [userId, startOfYear, endOfYear],
        );

        // 3. Category Distribution (Expenses)
        const categoryExpenses = await this.expenseRepo.query(
            `SELECT c.CategoryName as name, SUM(e.Amount) as value
       FROM expenses e
       JOIN categories c ON e.CategoryID = c.CategoryID
       WHERE e.UserID = ? AND e.ExpenseDate BETWEEN ? AND ?
       GROUP BY c.CategoryName`,
            [userId, startOfYear, endOfYear],
        );

        const categoryIncomes = await this.incomeRepo.query(
            `SELECT c.CategoryName as name, SUM(i.Amount) as value
       FROM incomes i
       JOIN categories c ON i.CategoryID = c.CategoryID
       WHERE i.UserID = ? AND i.IncomeDate BETWEEN ? AND ?
       GROUP BY c.CategoryName`,
            [userId, startOfYear, endOfYear],
        );

        // 4. Recent Transactions
        const recentIncomes = await this.incomeRepo
            .createQueryBuilder('income')
            .leftJoinAndSelect('income.category', 'category')
            .leftJoinAndSelect('income.people', 'people')
            .leftJoinAndSelect('income.project', 'project')
            .where('income.userId = :userId', { userId })
            .orderBy('income.incomeDate', 'DESC')
            .limit(5)
            .getMany();

        const recentExpenses = await this.expenseRepo
            .createQueryBuilder('expense')
            .leftJoinAndSelect('expense.category', 'category')
            .leftJoinAndSelect('expense.people', 'people')
            .leftJoinAndSelect('expense.project', 'project')
            .where('expense.userId = :userId', { userId })
            .orderBy('expense.expenseDate', 'DESC')
            .limit(5)
            .getMany();

        const formattedIncomes = recentIncomes.map(i => ({
            id: i.incomeId,
            type: 'income',
            date: i.incomeDate,
            amount: i.amount,
            category: i.category?.categoryName,
            people: i.people?.peopleName,
            project: i.project?.projectName,
            description: i.incomeDetail,
        }));

        const formattedExpenses = recentExpenses.map(e => ({
            id: e.expenseId,
            type: 'expense',
            date: e.expenseDate,
            amount: e.amount,
            category: e.category?.categoryName,
            people: e.people?.peopleName,
            project: e.project?.projectName,
            description: e.expenseDetail,
        }));

        const recentTransactions = [...formattedIncomes, ...formattedExpenses]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 6);

        return {
            overview: {
                totalIncome: Number(totalIncome.sum) || 0,
                totalExpense: Number(totalExpense.sum) || 0,
                balance: (Number(totalIncome.sum) || 0) - (Number(totalExpense.sum) || 0),
                thisMonthExpense: Number(thisMonthExpense.sum) || 0,
            },
            monthlyTrends: this.formatMonthlyTrend(monthlyIncome, monthlyExpense),
            categoryDistribution: {
                expenses: categoryExpenses,
                incomes: categoryIncomes,
            },
            recentTransactions,
        };
    }

    private formatMonthlyTrend(incomeData: any[], expenseData: any[]) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months.map((m, i) => {
            const monthIdx = i + 1;
            const income = incomeData.find(d => d.month === monthIdx)?.total || 0;
            const expense = expenseData.find(d => d.month === monthIdx)?.total || 0;
            return {
                month: m,
                Income: Number(income),
                Expense: Number(expense),
            };
        });
    }
}
