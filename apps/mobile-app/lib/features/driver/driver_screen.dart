import 'package:flutter/material.dart';

class DriverScreen extends StatefulWidget {
  const DriverScreen({super.key});

  @override
  State<DriverScreen> createState() => _DriverScreenState();
}

class _DriverScreenState extends State<DriverScreen> {
  bool _isTripInProgress = false;
  final Stopwatch _stopwatch = Stopwatch();
  late final Stream<String> _timerStream;

  @override
  void initState() {
    super.initState();
    _timerStream = Stream.periodic(const Duration(seconds: 1), (tick) {
      if (!_stopwatch.isRunning) return '00:00:00';
      final elapsed = _stopwatch.elapsed;
      final hours = elapsed.inHours.toString().padLeft(2, '0');
      final minutes = (elapsed.inMinutes % 60).toString().padLeft(2, '0');
      final seconds = (elapsed.inSeconds % 60).toString().padLeft(2, '0');
      return '$hours:$minutes:$seconds';
    });
  }

  void _toggleTrip() {
    setState(() {
      if (_isTripInProgress) {
        _stopwatch.stop();
        _stopwatch.reset();
      } else {
        _stopwatch.start();
      }
      _isTripInProgress = !_isTripInProgress;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Driver Console')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            if (_isTripInProgress) ...[
              const Text(
                'Trip in Progress',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.green),
              ),
              const SizedBox(height: 20),
              StreamBuilder<String>(
                stream: _timerStream,
                initialData: '00:00:00',
                builder: (context, snapshot) {
                  return Text(
                    snapshot.data ?? '00:00:00',
                    style: const TextStyle(fontSize: 48, fontFamily: 'monospace'),
                  );
                },
              ),
            ] else ...[
              const Icon(Icons.directions_bus, size: 100, color: Colors.grey),
              const SizedBox(height: 20),
              const Text(
                'Ready to Start?',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
              ),
            ],
            const SizedBox(height: 40),
            SizedBox(
              width: 200,
              height: 60,
              child: ElevatedButton(
                onPressed: _toggleTrip,
                style: ElevatedButton.styleFrom(
                  backgroundColor: _isTripInProgress ? Colors.red : Colors.green,
                  foregroundColor: Colors.white,
                ),
                child: Text(
                  _isTripInProgress ? 'End Trip' : 'Start Trip',
                  style: const TextStyle(fontSize: 20),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
