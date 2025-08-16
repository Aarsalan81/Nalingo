import React from "react";
import { JitsiMeeting } from "@jitsi/react-sdk";

import '../assets/Styles/ChatRoom.css'

const VideoCallRoom = ({ roomName, userName }) => {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200">
            <div className="w-full max-w-5xl h-[80vh] rounded-xl overflow-hidden shadow-lg border border-gray-300">
                <JitsiMeeting
                    domain="meet.jit.si"
                    roomName={roomName || "my-awesome-classroom"}
                    configOverwrite={{
                        startWithAudioMuted: false,
                        disableModeratorIndicator: false,
                        enableEmailInStats: false,
                        disableSimulcast: false,
                        startScreenSharing: false,
                        enableNoisyMicDetection: true,
                    }}
                    interfaceConfigOverwrite={{
                        DEFAULT_REMOTE_DISPLAY_NAME: 'دانشجو',
                        DEFAULT_LOCAL_DISPLAY_NAME: userName || 'شما',
                        SHOW_JITSI_WATERMARK: false,
                        SHOW_BRAND_WATERMARK: false,
                        HIDE_INVITE_MORE_HEADER: true,
                    }}
                    userInfo={{
                        displayName: userName || 'مهمان',
                    }}
                />
            </div>
        </div>

    );
};

export default VideoCallRoom;
