#import <React/RCTBridgeModule.h>
@import FirebaseCore;
@import FirebaseAnalytics;
@import FirebaseCrashlytics;

@interface TimoryTelemetry : NSObject <RCTBridgeModule>
@end

@implementation TimoryTelemetry
RCT_EXPORT_MODULE()
+ (BOOL)requiresMainQueueSetup { return NO; }

RCT_EXPORT_METHOD(screen:(NSString *)name) {
  if ([FIRApp defaultApp]) {
    [FIRAnalytics logEventWithName:kFIREventScreenView parameters:@{kFIRParameterScreenName: name}];
  }
}
RCT_EXPORT_METHOD(recordFailure:(NSString *)operation) {
  if ([FIRApp defaultApp]) {
    NSError *error = [NSError errorWithDomain:@"Timory" code:1
                                    userInfo:@{NSLocalizedDescriptionKey: operation}];
    [[FIRCrashlytics crashlytics] recordError:error];
  }
}
@end
