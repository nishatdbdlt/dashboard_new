# -*- coding: utf-8 -*-

# from odoo import models, fields, api


# class bd_dashboard(models.Model):
#     _name = 'bd_dashboard.bd_dashboard'
#     _description = 'bd_dashboard.bd_dashboard'

#     name = fields.Char()
#     value = fields.Integer()
#     value2 = fields.Float(compute="_value_pc", store=True)
#     description = fields.Text()
#
#     @api.depends('value')
#     def _value_pc(self):
#         for record in self:
#             record.value2 = float(record.value) / 100

