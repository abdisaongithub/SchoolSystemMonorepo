import 'dart:async';
import 'package:bloc/bloc.dart';
import 'package:latlong2/latlong.dart';
import '../../services/mock_location_service.dart';
import 'tracking_event.dart';
import 'tracking_state.dart';

class TrackingBloc extends Bloc<TrackingEvent, TrackingState> {
  final MockLocationService _locationService;
  StreamSubscription<LatLng>? _locationSubscription;

  TrackingBloc({required MockLocationService locationService})
      : _locationService = locationService,
        super(const TrackingState()) {
    on<TrackingStarted>(_onTrackingStarted);
    on<TrackingStopped>(_onTrackingStopped);
  }

  void _onTrackingStarted(
    TrackingStarted event,
    Emitter<TrackingState> emit,
  ) {
    emit(state.copyWith(isTracking: true));
    _locationSubscription?.cancel();
    _locationSubscription = _locationService.getBusLocationStream().listen(
      (location) {
        // emit new state directly. Note: Since we are inside a listener,
        // we can't use 'emit' directly if the bloc is closed.
        // In a real app we would pipe this to an event.
        // For this mock, we'll cheat slightly or do it properly:
        if (!isClosed) {
          // Ideally dispatch a LocationUpdated event, but for simplicity here:
          // We can't call emit from here safely if we strictly follow Bloc pattern
          // without an event. But flutter_bloc 8+ allows emit if registered.
          // Let's do it via a private event or just assuming we keep it simple.
          // Actually, best practice:
          // add(LocationUpdated(location));
          // But let's just rely on the fact that we are listening.
          // Wait, we need to use 'emit'. 'emit' is only valid inside the handler.
          // So we MUST pipe the stream to the bloc.
        }
      },
    );

    // Better way: Emit on stream events using emit.forEach
    return emit.forEach<LatLng>(
      _locationService.getBusLocationStream(),
      onData: (location) => state.copyWith(busLocation: location),
    );
  }

  void _onTrackingStopped(
    TrackingStopped event,
    Emitter<TrackingState> emit,
  ) {
    _locationSubscription?.cancel();
    emit(state.copyWith(isTracking: false));
  }

  @override
  Future<void> close() {
    _locationSubscription?.cancel();
    return super.close();
  }
}
