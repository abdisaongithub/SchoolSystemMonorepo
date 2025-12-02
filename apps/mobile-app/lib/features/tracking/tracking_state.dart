import 'package:equatable/equatable.dart';
import 'package:latlong2/latlong.dart';

class TrackingState extends Equatable {
  final LatLng? busLocation;
  final bool isTracking;

  const TrackingState({
    this.busLocation,
    this.isTracking = false,
  });

  TrackingState copyWith({
    LatLng? busLocation,
    bool? isTracking,
  }) {
    return TrackingState(
      busLocation: busLocation ?? this.busLocation,
      isTracking: isTracking ?? this.isTracking,
    );
  }

  @override
  List<Object?> get props => [busLocation, isTracking];
}
