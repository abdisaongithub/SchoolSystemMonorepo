import 'package:equatable/equatable.dart';

abstract class TrackingEvent extends Equatable {
  const TrackingEvent();

  @override
  List<Object> get props => [];
}

class TrackingStarted extends TrackingEvent {}

class TrackingStopped extends TrackingEvent {}
