import Foundation
import Virtualization
let config = VZVirtualMachineConfiguration()
let boot = VZLinuxBootLoader(kernelURL:URL(fileURLWithPath:"Image"))
boot.initialRamdiskURL=URL(fileURLWithPath:"boot.gz")
boot.commandLine="console=hvc0 rdinit=/begin loglevel=3 panic=1"
config.bootLoader=boot
config.cpuCount=2
config.memorySize=512*1024*1024
let nic=VZVirtioNetworkDeviceConfiguration()
nic.attachment=VZNATNetworkDeviceAttachment()
config.networkDevices=[nic]
config.entropyDevices=[VZVirtioEntropyDeviceConfiguration()]
let serial=VZVirtioConsoleDeviceSerialPortConfiguration()
serial.attachment=VZFileHandleSerialPortAttachment(fileHandleForReading:nil,fileHandleForWriting:.standardOutput)
config.serialPorts=[serial]
try config.validate()
let vm=VZVirtualMachine(configuration:config)
vm.start { r in if case .failure(let error)=r {print(error);exit(1)} }
let timer=DispatchSource.makeTimerSource(queue:.main)
timer.schedule(deadline:.now() + 2,repeating:1)
timer.setEventHandler { if vm.state == .stopped {exit(0)} }
timer.resume()
DispatchQueue.main.asyncAfter(deadline:.now()+65){exit(2)}
dispatchMain()
