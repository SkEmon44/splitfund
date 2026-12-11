// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {SplitFund} from "../src/SplitFund.sol";

/// @notice Deploys SplitFund bound to the real tUSD8 on QDay Aevum testnet (chain 44005).
///         Refuses to run on any other chain. The deployer key is supplied by forge
///         (--private-key / keystore) and never appears in this repo.
///
///   forge script script/DeploySplitFund.s.sol --rpc-url https://rpc-test.qday.info \
///     --broadcast --legacy --private-key $PK
contract DeploySplitFund is Script {
    address constant AEVUM_TUSD8 = 0x456569838f1d43009A91ebA4263147Afd7233483;
    uint256 constant AEVUM_CHAIN = 44005;

    function run() external returns (SplitFund fund) {
        require(block.chainid == AEVUM_CHAIN, "SplitFund deploys to Aevum testnet (44005) only");
        require(AEVUM_TUSD8.code.length > 0, "tUSD8 not found at the expected address");

        vm.startBroadcast();
        fund = new SplitFund(AEVUM_TUSD8);
        vm.stopBroadcast();

        console.log("chainId  ", block.chainid);
        console.log("token    ", AEVUM_TUSD8);
        console.log("SplitFund", address(fund));
    }
}
