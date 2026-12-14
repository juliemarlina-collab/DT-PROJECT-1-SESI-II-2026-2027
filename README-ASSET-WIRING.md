# SMART DT STUDIO V4.9.0 — Asset Wiring Fix

Apply over current Global Shell deployment. Extract and upload matching paths; replace seven files. No new assets required: originals already exist in `assets/` in GitHub main. Use commit message `V4.9.0 - Restore original learning artwork and video wiring`. Do not delete assets or change header/footer.

Restores existing original images by referencing verified root asset paths, rather than duplicating binary files into nested directories. D01–D04 examples now include raw findings, insight, persona, and user needs artwork respectively. D03 and D04 card references corrected. Existing D02 concept infographic retained. Four original video paths corrected.

Tests: all seven source blobs matched inspected GitHub main tree 181c99e7b2df95db2da16f347f726d282ed30c74; all original HTML IDs and data-k keys unchanged; inserted four figures verified within their corresponding example panels; JavaScript syntax passed. Repository asset listing confirms target paths exist. No browser/live rendering or binary image content inspection performed; GitHub write was forbidden and direct binary download unavailable. No production changes made.
