const Employee = require('../models/employeeModel');


exports.getAllEmployees = async (req, res) => {
    try {
        const { department } = req.query;
        let filter = {};
        if (department) filter.department = department;

        const employees = await Employee.find(filter);
        res.status(200).json({
            success: true,
            count: employees.length,
            data: employees
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }
        res.status(200).json({ success: true, data: employee });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.createEmployee = async (req, res) => {
    try {
        const { fullName, email, department, designation, salary, joiningDate } = req.body;

        if (!fullName || !email || !department || !designation || !salary || !joiningDate) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        if (salary <= 0) {
            return res.status(400).json({ success: false, message: 'Salary must be greater than zero' });
        }

        const existingEmployee = await Employee.findOne({ email });
        if (existingEmployee) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }

        const employee = await Employee.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Employee created successfully',
            data: employee
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }
        res.status(200).json({
            success: true,
            message: 'Employee updated successfully',
            data: employee
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }
        res.status(200).json({
            success: true,
            message: 'Employee deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};