import type { NodeTypes } from '@xyflow/react';

import { PositionLoggerNode } from './PositionLoggerNode';
import { CodeBlockNode } from './CodeBlockNode';
import { CodeBlockNodeNew } from './CodeBlockNodeNew';
import { AppNode } from './types';

export const initialNodes: AppNode[] = [
  { id: 'a', type: 'input', position: { x: 0, y: 0 }, data: { label: 'wire' } },
  {
    id: 'b',
    type: 'position-logger',
    position: { x: -100, y: 100 },
    data: { label: 'drag me!' },
  },
  { id: 'c', position: { x: 100, y: 100 }, data: { label: 'your ideas' } },
  {
    id: 'd',
    type: 'output',
    position: { x: 0, y: 200 },
    data: { label: 'with React Flow' },
  },
  {
    id: 'e',
    type: 'code-block-node',
    position: { x: 0, y: 200 },
    data: {
      code: "\/\/ SPDX-License-Identifier: GPL-3.0\r\npragma solidity >=0.7.0 <0.9.0;\r\n\/\/\/ @title Voting with delegation.\r\ncontract Ballot {\r\n    \/\/ This declares a new complex type which will\r\n    \/\/ be used for variables later.\r\n    \/\/ It will represent a single voter.\r\n    struct Voter {\r\n        uint weight; \/\/ weight is accumulated by delegation\r\n        bool voted;  \/\/ if true, that person already voted\r\n        address delegate; \/\/ person delegated to\r\n        uint vote;   \/\/ index of the voted proposal\r\n    }\r\n\r\n    \/\/ This is a type for a single proposal.\r\n    struct Proposal {\r\n        bytes32 name;   \/\/ short name (up to 32 bytes)\r\n        uint voteCount; \/\/ number of accumulated votes\r\n    }\r\n\r\n    address public chairperson;\r\n\r\n    \/\/ This declares a state variable that\r\n    \/\/ stores a `Voter` struct for each possible address.\r\n    mapping(address => Voter) public voters;\r\n\r\n    \/\/ A dynamically-sized array of `Proposal` structs.\r\n    Proposal[] public proposals;\r\n\r\n    \/\/\/ Create a new ballot to choose one of `proposalNames`.\r\n    constructor(bytes32[] memory proposalNames) {\r\n        chairperson = msg.sender;\r\n        voters[chairperson].weight = 1;\r\n\r\n        \/\/ For each of the provided proposal names,\r\n        \/\/ create a new proposal object and add it\r\n        \/\/ to the end of the array.\r\n        for (uint i = 0; i < proposalNames.length; i++) {\r\n            \/\/ `Proposal({...})` creates a temporary\r\n            \/\/ Proposal object and `proposals.push(...)`\r\n            \/\/ appends it to the end of `proposals`.\r\n            proposals.push(Proposal({\r\n                name: proposalNames[i],\r\n                voteCount: 0\r\n            }));\r\n        }\r\n    }\r\n\r\n    \/\/ Give `voter` the right to vote on this ballot.\r\n    \/\/ May only be called by `chairperson`.\r\n    function giveRightToVote(address voter) external {\r\n        \/\/ If the first argument of `require` evaluates\r\n        \/\/ to `false`, execution terminates and all\r\n        \/\/ changes to the state and to Ether balances\r\n        \/\/ are reverted.\r\n        \/\/ This used to consume all gas in old EVM versions, but\r\n        \/\/ not anymore.\r\n        \/\/ It is often a good idea to use `require` to check if\r\n        \/\/ functions are called correctly.\r\n        \/\/ As a second argument, you can also provide an\r\n        \/\/ explanation about what went wrong.\r\n        require(\r\n            msg.sender == chairperson,\r\n            \"Only chairperson can give right to vote.\"\r\n        );\r\n        require(\r\n            !voters[voter].voted,\r\n            \"The voter already voted.\"\r\n        );\r\n        require(voters[voter].weight == 0);\r\n        voters[voter].weight = 1;\r\n    }\r\n\r\n    \/\/\/ Delegate your vote to the voter `to`.\r\n    function delegate(address to) external {\r\n        \/\/ assigns reference\r\n        Voter storage sender = voters[msg.sender];\r\n        require(sender.weight != 0, \"You have no right to vote\");\r\n        require(!sender.voted, \"You already voted.\");\r\n\r\n        require(to != msg.sender, \"Self-delegation is disallowed.\");\r\n\r\n        \/\/ Forward the delegation as long as\r\n        \/\/ `to` also delegated.\r\n        \/\/ In general, such loops are very dangerous,\r\n        \/\/ because if they run too long, they might\r\n        \/\/ need more gas than is available in a block.\r\n        \/\/ In this case, the delegation will not be executed,\r\n        \/\/ but in other situations, such loops might\r\n        \/\/ cause a contract to get \"stuck\" completely.\r\n        while (voters[to].delegate != address(0)) {\r\n            to = voters[to].delegate;\r\n\r\n            \/\/ We found a loop in the delegation, not allowed.\r\n            require(to != msg.sender, \"Found loop in delegation.\");\r\n        }\r\n\r\n        Voter storage delegate_ = voters[to];\r\n\r\n        \/\/ Voters cannot delegate to accounts that cannot vote.\r\n        require(delegate_.weight >= 1);\r\n\r\n        \/\/ Since `sender` is a reference, this\r\n        \/\/ modifies `voters[msg.sender]`.\r\n        sender.voted = true;\r\n        sender.delegate = to;\r\n\r\n        if (delegate_.voted) {\r\n            \/\/ If the delegate already voted,\r\n            \/\/ directly add to the number of votes\r\n            proposals[delegate_.vote].voteCount += sender.weight;\r\n        } else {\r\n            \/\/ If the delegate did not vote yet,\r\n            \/\/ add to her weight.\r\n            delegate_.weight += sender.weight;\r\n        }\r\n    }\r\n\r\n    \/\/\/ Give your vote (including votes delegated to you)\r\n    \/\/\/ to proposal `proposals[proposal].name`.\r\n    function vote(uint proposal) external {\r\n        Voter storage sender = voters[msg.sender];\r\n        require(sender.weight != 0, \"Has no right to vote\");\r\n        require(!sender.voted, \"Already voted.\");\r\n        sender.voted = true;\r\n        sender.vote = proposal;\r\n\r\n        \/\/ If `proposal` is out of the range of the array,\r\n        \/\/ this will throw automatically and revert all\r\n        \/\/ changes.\r\n        proposals[proposal].voteCount += sender.weight;\r\n    }\r\n\r\n    \/\/\/ @dev Computes the winning proposal taking all\r\n    \/\/\/ previous votes into account.\r\n    function winningProposal() public view\r\n            returns (uint winningProposal_)\r\n    {\r\n        uint winningVoteCount = 0;\r\n        for (uint p = 0; p < proposals.length; p++) {\r\n            if (proposals[p].voteCount > winningVoteCount) {\r\n                winningVoteCount = proposals[p].voteCount;\r\n                winningProposal_ = p;\r\n            }\r\n        }\r\n    }\r\n\r\n    \/\/ Calls winningProposal() function to get the index\r\n    \/\/ of the winner contained in the proposals array and then\r\n    \/\/ returns the name of the winner\r\n    function winnerName() external view\r\n            returns (bytes32 winnerName_)\r\n    {\r\n        winnerName_ = proposals[winningProposal()].name;\r\n    }\r\n}",
      language: "solidity"
    },
  },
];

export const nodeTypes = {
  'position-logger': PositionLoggerNode,
  'code-block-node': CodeBlockNode,
  // Add any of your custom nodes here!
} satisfies NodeTypes;
