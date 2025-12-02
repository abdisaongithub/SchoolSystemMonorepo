import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import '../auth/auth_bloc.dart';
import '../auth/auth_state.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final username = context.select((AuthBloc bloc) => bloc.state.username);

    return Scaffold(
      appBar: AppBar(title: const Text('Dashboard')),
      body: ListView(
        padding: const EdgeInsets.all(16.0),
        children: [
          Card(
            color: Colors.blue.shade50,
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Welcome back, $username!',
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 8),
                  const Text('You have 3 upcoming classes today.'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          _buildSectionTitle('Today\'s Schedule'),
          _buildClassCard('Math 101', '09:00 AM - 10:30 AM', Colors.orange),
          _buildClassCard('History 202', '11:00 AM - 12:30 PM', Colors.green),
          _buildClassCard('Physics Lab', '02:00 PM - 04:00 PM', Colors.purple),
          
          const SizedBox(height: 24),
          _buildSectionTitle('Upcoming Exams'),
          _buildExamCard('Mathematics Midterm', 'Oct 25, 2023', 'Room 302'),
          _buildExamCard('Physics Final', 'Nov 10, 2023', 'Room 105'),
          _buildExamCard('History Quiz', 'Nov 15, 2023', 'Online'),
        ],
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8.0),
      child: Text(
        title,
        style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
      ),
    );
  }

  Widget _buildClassCard(String subject, String time, Color color) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: color.withOpacity(0.2),
          child: Icon(Icons.book, color: color),
        ),
        title: Text(subject),
        subtitle: Text(time),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      ),
    );
  }

  Widget _buildExamCard(String subject, String date, String location) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: Colors.redAccent,
          child: Icon(Icons.assignment, color: Colors.white),
        ),
        title: Text(subject),
        subtitle: Text('$date • $location'),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      ),
    );
  }
}
