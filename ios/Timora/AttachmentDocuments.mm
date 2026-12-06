#import <React/RCTBridgeModule.h>
#import <React/RCTUtils.h>
#import <UIKit/UIKit.h>
#import <QuickLook/QuickLook.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

@interface AttachmentDocuments : NSObject <RCTBridgeModule, UIDocumentPickerDelegate, QLPreviewControllerDataSource, QLPreviewControllerDelegate>
@property(nonatomic, copy) RCTPromiseResolveBlock picked;
@property(nonatomic, copy) RCTPromiseRejectBlock failed;
@property(nonatomic, strong) NSURL *previewURL;
@end

@implementation AttachmentDocuments
RCT_EXPORT_MODULE()
- (dispatch_queue_t)methodQueue { return dispatch_get_main_queue(); }
RCT_EXPORT_METHOD(pick:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject) {
  UIViewController *host = RCTPresentedViewController();
  if (!host || self.picked) { reject(@"BUSY", @"Picker unavailable", nil); return; }
  self.picked = resolve;
  self.failed = reject;
  NSArray *types = @[UTTypePDF, [UTType typeWithFilenameExtension:@"doc"], [UTType typeWithFilenameExtension:@"docx"]];
  UIDocumentPickerViewController *picker = [[UIDocumentPickerViewController alloc] initForOpeningContentTypes:types asCopy:NO];
  picker.allowsMultipleSelection = YES;
  picker.delegate = self;
  [host presentViewController:picker animated:YES completion:nil];
}
- (void)documentPickerWasCancelled:(UIDocumentPickerViewController *)controller {
  self.picked(@[]); self.picked = nil; self.failed = nil;
}
- (void)documentPicker:(UIDocumentPickerViewController *)controller didPickDocumentsAtURLs:(NSArray<NSURL *> *)urls {
  NSMutableArray *items = [NSMutableArray array];
  for (NSURL *url in urls) {
    BOOL scoped = [url startAccessingSecurityScopedResource];
    NSError *error = nil;
    NSData *token = [url bookmarkDataWithOptions:NSURLBookmarkCreationMinimalBookmark includingResourceValuesForKeys:nil relativeToURL:nil error:&error];
    if (scoped) [url stopAccessingSecurityScopedResource];
    if (!token) { self.failed(@"PICK_FAILED", @"Document access unavailable", error); self.picked=nil; self.failed=nil; return; }
    [items addObject:@{@"uri":url.absoluteString, @"name":url.lastPathComponent, @"kind":@"document", @"bookmark":[token base64EncodedStringWithOptions:0]}];
  }
  self.picked(items); self.picked=nil; self.failed=nil;
}
RCT_EXPORT_METHOD(preview:(NSString *)path bookmark:(NSString *)bookmark resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject) {
  NSData *data = [[NSData alloc] initWithBase64EncodedString:bookmark options:0];
  NSURL *url = data ? [NSURL URLByResolvingBookmarkData:data options:NSURLBookmarkResolutionWithoutUI relativeToURL:nil bookmarkDataIsStale:NULL error:NULL] : nil;
  UIViewController *host = RCTPresentedViewController();
  if (!url || !host || self.previewURL || ![url startAccessingSecurityScopedResource]) { reject(@"OPEN_FAILED", @"Document unavailable", nil); return; }
  self.previewURL = url;
  QLPreviewController *preview = [QLPreviewController new]; preview.dataSource=self; preview.delegate=self;
  [host presentViewController:preview animated:YES completion:nil]; resolve(nil);
}
- (NSInteger)numberOfPreviewItemsInPreviewController:(QLPreviewController *)controller { return self.previewURL ? 1 : 0; }
- (id<QLPreviewItem>)previewController:(QLPreviewController *)controller previewItemAtIndex:(NSInteger)index { return self.previewURL; }
- (void)previewControllerDidDismiss:(QLPreviewController *)controller { [self.previewURL stopAccessingSecurityScopedResource]; self.previewURL=nil; }
@end
