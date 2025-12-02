import 'dart:async';
import 'package:latlong2/latlong.dart';

class MockLocationService {
  // A loop of coordinates around a hypothetical city block (London area for this example)
  final List<LatLng> _routePoints = [
    const LatLng(51.509364, -0.128928),
    const LatLng(51.509400, -0.128800),
    const LatLng(51.509500, -0.128600),
    const LatLng(51.509600, -0.128400),
    const LatLng(51.509700, -0.128200),
    const LatLng(51.509800, -0.128000),
    const LatLng(51.509900, -0.127800),
    const LatLng(51.510000, -0.127600),
    const LatLng(51.510000, -0.128000),
    const LatLng(51.510000, -0.128500),
    const LatLng(51.510000, -0.129000),
    const LatLng(51.509800, -0.129000),
    const LatLng(51.509600, -0.129000),
    const LatLng(51.509400, -0.129000),
  ];

  Stream<LatLng> getBusLocationStream() {
    int index = 0;
    return Stream.periodic(const Duration(seconds: 2), (tick) {
      final point = _routePoints[index];
      index = (index + 1) % _routePoints.length;
      return point;
    });
  }
}
