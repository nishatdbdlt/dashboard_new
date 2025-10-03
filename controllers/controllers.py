# -*- coding: utf-8 -*-
# from odoo import http


# class BdDashboard(http.Controller):
#     @http.route('/bd_dashboard/bd_dashboard', auth='public')
#     def index(self, **kw):
#         return "Hello, world"

#     @http.route('/bd_dashboard/bd_dashboard/objects', auth='public')
#     def list(self, **kw):
#         return http.request.render('bd_dashboard.listing', {
#             'root': '/bd_dashboard/bd_dashboard',
#             'objects': http.request.env['bd_dashboard.bd_dashboard'].search([]),
#         })

#     @http.route('/bd_dashboard/bd_dashboard/objects/<model("bd_dashboard.bd_dashboard"):obj>', auth='public')
#     def object(self, obj, **kw):
#         return http.request.render('bd_dashboard.object', {
#             'object': obj
#         })

